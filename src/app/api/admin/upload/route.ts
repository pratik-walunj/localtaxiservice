import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/auth";
import { sniffImage, UPLOAD_ROOT } from "@/lib/uploads";

const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(req: Request) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "Image must be under 5 MB" }, { status: 413 });
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = sniffImage(buf);
  if (!ext) return NextResponse.json({ error: "Upload a JPG, PNG, WebP or AVIF image" }, { status: 415 });

  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const name = `${randomBytes(10).toString("hex")}.${ext}`;
  await mkdir(path.join(/*turbopackIgnore: true*/ UPLOAD_ROOT, year, month), { recursive: true });
  await writeFile(path.join(/*turbopackIgnore: true*/ UPLOAD_ROOT, year, month, name), buf);
  return NextResponse.json({ url: `/media/${year}/${month}/${name}` });
}
