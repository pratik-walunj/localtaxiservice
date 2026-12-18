"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { createSession, destroySession, requireAdmin, requireOwner } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";

export type FormState = { error?: string; ok?: string } | undefined;

// Constant-time-ish failure path: compare against a dummy hash when the user is unknown.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);

export async function loginAction(_: FormState, form: FormData): Promise<FormState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const parsed = z.object({ email: z.email(), password: z.string().min(1).max(200) }).safeParse({
    email: String(form.get("email") ?? "").toLowerCase().trim(),
    password: form.get("password"),
  });
  if (!parsed.success) return { error: "Enter your email and password." };
  if (!rateLimit(`login:${ip}`, 8, 15 * 60 * 1000).ok || !rateLimit(`login:${parsed.data.email}`, 8, 15 * 60 * 1000).ok) {
    return { error: "Too many attempts. Please wait 15 minutes and try again." };
  }
  const user = await prisma.adminUser.findUnique({ where: { email: parsed.data.email } });
  const ok = await bcrypt.compare(parsed.data.password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !ok || !user.isActive) return { error: "Incorrect email or password." };

  await prisma.adminUser.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await createSession({ uid: user.id, email: user.email, name: user.name, role: user.role });
  const next = String(form.get("next") ?? "");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

export async function changePasswordAction(_: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const current = String(form.get("current") ?? "");
  const next = String(form.get("next") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  if (next.length < 10) return { error: "New password must be at least 10 characters." };
  if (next !== confirm) return { error: "New passwords do not match." };
  const user = await prisma.adminUser.findUniqueOrThrow({ where: { id: admin.id } });
  if (!(await bcrypt.compare(current, user.passwordHash))) return { error: "Current password is incorrect." };
  await prisma.adminUser.update({ where: { id: admin.id }, data: { passwordHash: await bcrypt.hash(next, 12) } });
  return { ok: "Password updated." };
}

const newUserSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  email: z.email("Enter a valid email").transform((v) => v.toLowerCase()),
  role: z.enum(["OWNER", "STAFF"]),
  password: z.string().min(10, "Temporary password must be at least 10 characters").max(200),
});

/** Owner-only: add an admin user with a temporary password (they should change it on first sign-in). */
export async function createAdminUserAction(_: FormState, form: FormData): Promise<FormState> {
  await requireOwner();
  const parsed = newUserSchema.safeParse({ name: form.get("name"), email: String(form.get("email") ?? "").trim(), role: form.get("role"), password: form.get("password") });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  const { password, ...data } = parsed.data;
  if (await prisma.adminUser.findUnique({ where: { email: data.email } })) return { error: "An account with this email already exists." };
  await prisma.adminUser.create({ data: { ...data, passwordHash: await bcrypt.hash(password, 12) } });
  revalidatePath("/admin/account");
  return { ok: `Account created for ${data.email}. Share the temporary password privately.` };
}

/** Owner-only: deactivate or reactivate another admin. Deactivated users are signed out on their next request. */
export async function setAdminActiveAction(id: string, isActive: boolean) {
  const owner = await requireOwner();
  if (id === owner.id) return;
  await prisma.adminUser.update({ where: { id }, data: { isActive } });
  revalidatePath("/admin/account");
}
