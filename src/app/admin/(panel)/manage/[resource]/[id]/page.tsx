import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { ResourceForm } from "@/components/admin/resource-form";
import { btn, Notice, PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { getResource } from "@/lib/admin/resources";
import { delegate, loadRelationOptions, toFormValues } from "@/lib/admin/engine";

export default async function ResourceEditPage({ params, searchParams }: PageProps<"/admin/manage/[resource]/[id]">) {
  await requireAdmin();
  const { resource, id } = await params;
  const def = getResource(resource);
  if (!def || def.singleton) notFound();
  const isNew = id === "new";
  const row = isNew ? null : await delegate(def.model).findUnique({ where: { id } });
  if (!isNew && !row) notFound();
  const { saved } = await searchParams;
  const relationOptions = await loadRelationOptions(def.fields.flatMap((f) => (f.relation ? [f.relation] : [])));
  const titleField = def.fields[0].name;
  const publicHref = def.publicPath && row?.slug ? def.publicPath.replace(":slug", String(row.slug)) : null;

  return (
    <>
      <PageHeader
        back={{ href: `/admin/manage/${def.key}`, label: def.title }}
        title={isNew ? `New ${def.singular.toLowerCase()}` : String(row?.[titleField] ?? row?.name ?? row?.slug ?? def.singular)}
        description={def.description}
        actions={publicHref ? <a href={publicHref} target="_blank" className={btn.outline}><ExternalLink className="size-4" /> View on website</a> : null}
      />
      {saved && <Notice>Created successfully.</Notice>}
      <ResourceForm
        resourceKey={def.key}
        id={isNew ? null : id}
        fields={def.fields}
        values={toFormValues(def.fields, row)}
        relationOptions={relationOptions as Record<string, { value: string; label: string }[]>}
        canDelete={def.key !== "countries"}
      />
    </>
  );
}
