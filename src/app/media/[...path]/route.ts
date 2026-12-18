import { readFile } from "node:fs/promises";
import path from "node:path";
import { MIME, UPLOAD_ROOT } from "@/lib/uploads";

/** Serves admin-uploaded images from UPLOAD_DIR (files added after build). */
export async function GET(_: Request, ctx: RouteContext<"/media/[...path]">) {
  const { path: parts } = await ctx.params;
  const file = path.resolve(/*turbopackIgnore: true*/ UPLOAD_ROOT, ...parts);
  if (!file.startsWith(UPLOAD_ROOT + path.sep)) return new Response("Not found", { status: 404 });
  const ext = path.extname(file).slice(1).toLowerCase();
  if (!MIME[ext]) return new Response("Not found", { status: 404 });
  try {
    const body = await readFile(file);
    return new Response(body, {
      headers: { "Content-Type": MIME[ext], "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
