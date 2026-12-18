"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { getResource } from "@/lib/admin/resources";
import { delegate, parseForm } from "@/lib/admin/engine";
import { slugify } from "@/lib/format";

export type SaveState = { error?: string; fieldErrors?: Record<string, string>; ok?: string } | undefined;

function friendlyError(err: unknown) {
  const e = err as { code?: string; meta?: { target?: string[] | string; field_name?: string } };
  if (e.code === "P2002") return `That value is already used (${[e.meta?.target].flat().filter(Boolean).join(", ") || "unique field"}). Choose another.`;
  if (e.code === "P2003" || e.code === "P2014") return "This record is linked to other records. Remove or reassign those first, or deactivate it instead.";
  if (e.code === "P2025") return "Record not found — it may have been deleted.";
  console.error("[admin] save failed", err);
  return "Could not save. Please check the values and try again.";
}

export async function saveResource(key: string, id: string | null, _: SaveState, form: FormData): Promise<SaveState> {
  await requireAdmin();
  const def = getResource(key);
  if (!def) return { error: "Unknown resource" };
  const { data, errors } = parseForm(def, form);

  if (def.key === "routes" && !errors.fromCityId && !errors.toCityId) {
    if (data.fromCityId === data.toCityId) errors.toCityId = "Destination must differ from origin";
    else if (!data.slug) {
      const [a, b] = await Promise.all([
        prisma.city.findUnique({ where: { id: String(data.fromCityId) }, select: { slug: true } }),
        prisma.city.findUnique({ where: { id: String(data.toCityId) }, select: { slug: true } }),
      ]);
      data.slug = slugify(`${a?.slug}-to-${b?.slug}-taxi`);
    }
  }
  if (Object.keys(errors).length) return { error: "Please fix the highlighted fields.", fieldErrors: errors };

  let savedId = id;
  try {
    const d = delegate(def.model);
    if (def.singleton) {
      await d.upsert({ where: { id: "default" }, update: data, create: { id: "default", ...data } });
    } else if (id) {
      await d.update({ where: { id }, data });
    } else {
      const created = await d.create({ data });
      savedId = String(created.id);
    }
  } catch (err) {
    return { error: friendlyError(err) };
  }
  revalidatePath("/", "layout");
  if (def.singleton) return { ok: "Settings saved. The website is updated." };
  if (!id) redirect(`/admin/manage/${key}/${savedId}?saved=1`);
  return { ok: "Saved. The website is updated." };
}

export async function deleteResource(key: string, id: string): Promise<SaveState> {
  await requireAdmin();
  const def = getResource(key);
  if (!def || def.singleton) return { error: "Cannot delete" };
  try {
    await delegate(def.model).delete({ where: { id } });
  } catch (err) {
    return { error: friendlyError(err) };
  }
  revalidatePath("/", "layout");
  redirect(`/admin/manage/${key}?deleted=1`);
}

export async function toggleResourceFlag(key: string, id: string, field: string) {
  await requireAdmin();
  const def = getResource(key);
  if (!def || !def.fields.some((f) => f.name === field && f.type === "boolean")) return;
  const d = delegate(def.model);
  const row = await d.findUnique({ where: { id }, select: { [field]: true } });
  if (!row) return;
  await d.update({ where: { id }, data: { [field]: !row[field] } });
  revalidatePath("/", "layout");
}
