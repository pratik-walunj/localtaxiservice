# Admin guide

This is the day-to-day guide for the people who run Local Taxi Service. The admin panel is at **`/admin`** (e.g. `https://localtaxiservice.in/admin`). All times are shown in **IST**.

## Signing in and accounts

- Sign in with your email and password. Sessions last 7 days on that browser. **Sign out** is on the *Your account* page (click your name at the bottom of the sidebar).
- After repeated wrong passwords, sign-in is paused for a few minutes.
- **Change your password** on *Your account*. Use at least 10 characters.
- **Owners** also see the team list and **Add a team member** on that page:
  - add staff or owner accounts with a temporary password (share it privately and ask them to change it);
  - deactivate anyone who leaves. A deactivated user is signed out on their next click.
- **Staff** can do everything except manage the team.

## First-time setup checklist

1. **Website settings**: phone (with `+91`), WhatsApp number, public email, address and opening hours. Call and WhatsApp buttons appear across the site only after these are filled in.
2. **Enquiry notification email**: where new-enquiry alerts go. This needs SMTP set up on the server (see DEPLOYMENT_GUIDE.md).
3. **Pages**: edit the Privacy Policy, Terms and Cancellation Policy. They are drafts with `[bracketed]` gaps that must be completed and reviewed.
4. **Vehicle categories**: upload real photos and check seats, luggage and features.
5. **Vehicle listings**: add the actual vehicles (registration, seats, Nepal permit eligibility). These are used when assigning bookings.
6. **Route pricing**: add prices you are confident about and tick *Verified* (see below).
7. **Show LocalBusiness schema** (Settings): turn this on once the address and phone are correct.

## Handling an enquiry

Every booking-form submission becomes an **enquiry** with an ID such as `LTS-261217-K7QX9`. The customer sees the same ID on screen and can quote it on the phone.

1. **Enquiries** lists the newest first. The sidebar badge counts *New* ones. Filter by status tab, search by ID, name, phone or place, or filter by date range. **Export CSV** downloads the current filtered view.
2. Open an enquiry to see the trip, customer, matched route (if any) and history. Use **Call** or **WhatsApp** at the top. WhatsApp opens with a greeting that quotes the enquiry ID.
3. Under **Update status**, move it through the pipeline:

| Status | Use when |
| --- | --- |
| New | Just received, nobody has contacted the customer yet |
| Contacted | You have spoken to or messaged the customer |
| Quotation Sent | You have sent a price. Enter the *Quoted amount*. |
| Follow-up | Waiting on the customer. Set *Follow up on* and the dashboard counts it when due. |
| Confirmed | The customer accepted and you have confirmed a vehicle is available |
| Completed | The trip is done |
| Cancelled | The customer cancelled or you could not serve the trip |

   Add a short **note for history** whenever something meaningful happens; it is logged with your name and the time. **Internal notes** are a free-text scratchpad, never shown to the customer.

4. **Create booking** only after you have *actually* confirmed vehicle availability and the customer has accepted. The site never confirms trips automatically. Creating a booking sets the enquiry to *Confirmed* and opens the booking.

## Bookings

- **Bookings** shows *Upcoming* trips by default (also *Past* and *All*).
- On a booking you can set the confirmed pickup time, assign a vehicle and driver, and record the agreed fare and advance received. The balance is calculated for you. Recording an advance here is only a note: **no payment is processed**.
- **Send confirmation** opens WhatsApp with a pre-written confirmation (booking ID, pickup, time, driver).
- Marking a booking *Completed* or *Cancelled* updates the original enquiry to match.

## Customers

Customers are created automatically from enquiries and matched by mobile number, so repeat customers are grouped together. Open a customer to see all their enquiries and bookings, correct their name or email, and keep notes.

## Dashboard

- **KPI tiles**: new enquiries, follow-ups due, enquiries in the last 7 days, and the 30-day conversion rate (confirmed or completed ÷ received).
- **Enquiries, last 30 days**: hover over a bar for the exact count.
- **Pipeline by status**, top journey types, top routes and the most-requested vehicles.
- Latest enquiries and upcoming trips.

## Fleet and pricing

- **Vehicle categories** are the 18 types shown on the website (Sedan, SUV, Tempo Traveller…). Edit text, seats, features and photos. Untick *Active* to hide one, and tick *Featured* to show it first.
- **Vehicle listings** are your real vehicles, used for booking assignment.
- **Routes** are from→to pages such as Gorakhpur → Kathmandu. Mark *Popular* to show them on the homepage, and *Cross-border* plus the border crossing for Nepal routes. The URL is generated automatically.
- **Route pricing**: each price row is for one vehicle category, either on a specific route or as a general rate when the route is left blank.
  - Choose *Fixed fare* or *Per km*.
  - Optionally set minimum km/day and driver allowance/day.
  - For tolls, parking and state tax, either tick *included* or enter the charge.
  - Nepal trips can have cross-border charges.
  - **A price only appears on the website when *Verified* and *Active* are both ticked.** Untick *Verified* the moment a price is out of date.

The same rule applies to a category's *Starting price*: it is only shown when *Price verified* is ticked. Otherwise visitors see "Fare on request".

## Locations

- **Cities** holds every pickup or drop place, including pilgrimage sites, hill stations and Nepal destinations (*Nepal destinations* in the sidebar is a shortcut filter).
  - **Aliases**: other names people search for, one per line (e.g. *Allahabad* on Prayagraj). Location search and enquiry matching use them.
  - **Canonical city**: set this only on a duplicate record that should *redirect* to another page (e.g. Gurgaon → Gurugram).
  - **Featured**: shows the city in homepage and footer lists.
  - **Content** (intro, local services, travel tips, attractions): see below.
- **States**, **Countries**, **Airports** and **Railway stations** belong to cities and appear on city pages and in location search. Only enter an airport or station code when you are sure of it.

**Do not delete cities. Untick *Active* instead.** Deleting a city also deletes its routes, prices, airports, stations and city FAQs.

### Writing city content

A city page is shown to Google (indexed and in the sitemap) only once its **intro is at least 200 characters**. Until then it is visible to visitors but marked `noindex`. Write things that are specific and true for that city: pickup points, popular trips, road and season tips, and which vehicles suit typical groups. Do not copy the same text between cities with only the name changed; search engines treat that as spam. See SEO_STRATEGY.md.

## Content

- **Services**: the service pages (local taxi, airport transfer, India–Nepal taxi…).
- **Testimonials**: add **only genuine reviews** from real customers, with their permission. A testimonial appears only when *Published* is ticked. Never invent reviews or ratings; it is misleading and can break consumer-protection law.
- **FAQs**: choose a *Scope*:
  - *Global* (homepage);
  - *Nepal* (Nepal page);
  - *City*, *Route* or *Service* (attached to that page; choose which one).
- **Pages**: the legal pages and any simple content pages.
- **SEO overrides**: for any URL path (e.g. `/nepal-taxi`) you can override the search title, description or share image, or tick *noindex* to hide the page from search engines.
- **Website settings**: contact details, address, hero and Nepal section text, announcement bar, social links.

Changes to public content appear on the website within a few minutes; most are immediate.

## Images

Until you upload your own, the site shows free stock photos from Unsplash (listed on the *Photo credits* page). Vehicle stock photos carry a small "Representative photo" label because they are not your actual vehicles. As soon as you upload a photo to a city, vehicle category or the homepage hero (Website settings → *Hero background photo*), it replaces the stock photo; nothing else needs changing. Real photos of your own fleet build far more trust than stock images, so replace the vehicle photos first.


Use the **Upload** button on any image field (JPG, PNG, WebP or AVIF, up to 5 MB). You can also paste an image URL, but only from hosts allowed in `next.config.ts` (currently Unsplash, Cloudinary, ImageKit and Google user content). Ask your developer to add other hosts. Always fill in the **alt text**: a short description such as "White Toyota Innova Crysta parked at Gorakhpur station". Use your own photos only, not photos copied from other websites.

## Privacy

Enquiries contain customers' personal data. Only export CSVs when needed, store them securely and delete them when done. Do not share customer details outside the business.
