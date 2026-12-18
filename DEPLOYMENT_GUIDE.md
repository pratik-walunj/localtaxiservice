# Deployment guide

The app is a standard Next.js 16 Node server backed by PostgreSQL. **Option A (a VPS)** is the recommended setup because admin image uploads are stored on disk. **Option B (Vercel or another serverless host)** works if you use image URLs instead of uploads.

## Requirements

- Node.js **20.9+** (22 LTS recommended)
- PostgreSQL **15+** (managed services such as Neon, Supabase, RDS or DigitalOcean are fine)
- A domain with HTTPS
- Optional: an SMTP account (e.g. Zoho, Google Workspace, Amazon SES, Brevo) for enquiry emails

## Environment

Set these in the host's environment, never in git (see [.env.example](.env.example)):

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/localtaxiservice?schema=public&sslmode=require"
AUTH_SECRET="<48+ random characters>"          # openssl rand -base64 48
NEXT_PUBLIC_SITE_URL="https://localtaxiservice.in"
ADMIN_EMAIL="owner@yourdomain"                  # first seed only
ADMIN_PASSWORD="<strong temporary password>"    # first seed only; change it after signing in
SMTP_HOST= SMTP_PORT=587 SMTP_USER= SMTP_PASSWORD= SMTP_FROM="Local Taxi Service <no-reply@localtaxiservice.in>"
ENQUIRY_WEBHOOK_URL=                            # optional
NEXT_PUBLIC_GA_ID=                              # optional, consent-gated
UPLOAD_DIR=/var/lib/localtaxiservice/uploads    # VPS only
```

Notes:
- `NEXT_PUBLIC_*` values are inlined at **build** time. Rebuild after changing them.
- `DATABASE_URL` must be reachable **during `next build`**, because public pages are pre-rendered from the database.
- After the first seed you can remove `ADMIN_PASSWORD` from the environment.

## Option A: VPS (Ubuntu + Nginx + PM2)

```bash
# as a deploy user, in /srv/localtaxiservice
git clone <your-repo> . && npm ci
npx prisma migrate deploy        # create/upgrade tables
npm run db:seed                  # first deploy only (safe to re-run; never overwrites admin edits)
npm run build
sudo mkdir -p /var/lib/localtaxiservice/uploads && sudo chown $USER /var/lib/localtaxiservice/uploads
npx pm2 start npm --name lts -- start -- -p 3000
npx pm2 save && npx pm2 startup
```

Nginx (TLS via certbot):

```nginx
server {
  server_name localtaxiservice.in www.localtaxiservice.in;
  client_max_body_size 6m;                       # uploads are capped at 5 MB
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $remote_addr;   # overwrite, don't append: used for rate limiting
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Redirect `www` to the apex (or the other way round) so only one host is canonical. It must match `NEXT_PUBLIC_SITE_URL`.

**Updating:** `git pull && npm ci && npx prisma migrate deploy && npm run build && npx pm2 reload lts`.

## Option B: Vercel / serverless

- Set the environment variables in the project settings and use a pooled Postgres URL (e.g. the Neon pooled endpoint).
- Build command: `prisma migrate deploy && next build`. `postinstall` already runs `prisma generate`.
- **Uploads:** serverless file systems are temporary, so files uploaded through admin will disappear. Either use hosted image URLs (Cloudinary or ImageKit are already allowed in `next.config.ts`), or replace the body of `src/app/api/admin/upload/route.ts` with an object-storage upload (S3/R2/Blob).
- **Rate limiting:** the built-in limiter is in-memory, per instance. On serverless it gives only partial protection. For stronger protection, back `src/lib/rate-limit.ts` with Redis/Upstash or use your platform's WAF rate rules on `POST /book` and `/admin/login`.

## Enquiry notifications

When an enquiry is saved, the app sends notifications *after* responding to the customer, so slow email never delays the form:
- **Email** goes to the *Enquiry notification email* in Admin → Settings, via the `SMTP_*` variables.
- **Webhook**: a JSON `POST` to `ENQUIRY_WEBHOOK_URL`. Use it for a CRM, Slack, Zapier, Make or n8n.

Failures are logged and never lose the enquiry. Enquiries always appear in the admin panel, and `notifiedAt` records successful notifications.

## Security checklist

- [ ] `AUTH_SECRET` is long, random and unique to production
- [ ] The seeded admin password was changed after the first sign-in; each person has their own account (Admin → Your account → Add a team member)
- [ ] HTTPS only. Session cookies are `Secure` in production.
- [ ] The database is not publicly reachable, or is restricted by IP/SSL; it has its own non-superuser role
- [ ] The proxy overwrites `X-Forwarded-For` with the real client IP (rate limits rely on it)
- [ ] The uploads directory is outside the code folder and backed up

Built in: bcrypt password hashes; HTTP-only signed session cookie with a DB re-check on every admin request; server-side Zod validation; a honeypot plus rate limits on the enquiry form and login; magic-byte checks on uploads; path-traversal-safe media serving; CSV formula-injection escaping; security headers; `noindex` on admin.

## Backups

- **Database:** a daily `pg_dump` kept off-server, e.g.
  `pg_dump "$DATABASE_URL" -Fc -f /backups/lts-$(date +%F).dump`.
  Restore with `pg_restore -d <db> --clean <file>`. Test a restore occasionally.
- **Uploads:** sync `UPLOAD_DIR` to object storage (e.g. `rclone sync`).

## After launch

1. In Admin → Settings: phone, WhatsApp, address and notification email. Turn on the LocalBusiness schema once these are correct.
2. Replace the legal page drafts with reviewed text.
3. Submit `https://localtaxiservice.in/sitemap.xml` to Google Search Console and Bing Webmaster Tools.
4. Send a test enquiry from a phone and confirm the email or webhook arrives, the enquiry shows in admin, and the WhatsApp links open correctly.
5. If you set `NEXT_PUBLIC_GA_ID`, check in GA4 DebugView that the consent banner gates loading and that `generate_lead` fires.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Build fails with a database connection error | `DATABASE_URL` is not available at build time, or the DB is not reachable from the build machine |
| `AUTH_SECRET must be set` | Missing, or shorter than 32 characters |
| Admin sign-in loops back to the login page | The cookie is not being set: check HTTPS, or that the domain matches `NEXT_PUBLIC_SITE_URL` |
| Uploaded images 404 after a redeploy | Uploads were stored in an ephemeral directory. Set `UPLOAD_DIR` to persistent storage. |
| Edits don't appear on the site | Public pages refresh within about 5 minutes; admin saves also trigger a refresh. Hard-refresh the browser. |
| No enquiry emails | Check the SMTP variables and the *Enquiry notification email* setting; look in the server logs for `[notify]` |
