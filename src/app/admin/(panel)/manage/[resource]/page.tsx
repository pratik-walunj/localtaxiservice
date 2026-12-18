import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, Plus, Search } from "lucide-react";
import { BoolDot, btn, input, Notice, PageHeader, Pagination, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getResource } from "@/lib/admin/resources";
import { delegate, listInclude, loadRelationOptions, relationLabel } from "@/lib/admin/engine";

const PER_PAGE = 25;

export default async function ResourceListPage({ params, searchParams }: PageProps<"/admin/manage/[resource]">) {
  await requireAdmin();
  const { resource } = await params;
  const def = getResource(resource);
  if (!def || def.singleton) notFound();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const page = Math.max(1, Number(sp.page) || 1);

  const where: Record<string, unknown> = {};
  if (q && def.search.length) where.OR = def.search.map((f) => ({ [f]: { contains: q, mode: "insensitive" } }));
  const activeFilters: Record<string, string> = {};
  for (const f of def.filters ?? []) {
    const v = sp[`f_${f.name.replace(/Id$/, "")}`] ?? sp[`f_${f.name}`];
    if (typeof v !== "string" || !v) continue;
    activeFilters[f.name] = v;
    if (f.name === "countryId" && v.length === 2) where.country = { code: v.toUpperCase() };
    else if (v === "true" || v === "false") where[f.name] = v === "true";
    else where[f.name] = v;
  }

  const d = delegate(def.model);
  const [rows, total, relOpts] = await Promise.all([
    d.findMany({ where, include: listInclude(def), orderBy: def.orderBy, skip: (page - 1) * PER_PAGE, take: PER_PAGE }),
    d.count({ where }),
    loadRelationOptions((def.filters ?? []).flatMap((f) => (f.relation ? [f.relation] : []))),
  ]);
  const nepal = activeFilters.countryId?.toUpperCase() === "NP" || (await prisma.country.findFirst({ where: { id: activeFilters.countryId ?? "-", code: "NP" } })) !== null;
  const pages = Math.ceil(total / PER_PAGE);
  const buildHref = (p: number) => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries(sp)) if (typeof v === "string" && k !== "page") u.set(k, v);
    u.set("page", String(p));
    return `?${u}`;
  };

  return (
    <>
      <PageHeader
        title={nepal ? "Nepal destinations" : def.title}
        description={def.description}
        actions={<Link href={`/admin/manage/${def.key}/new`} className={btn.gold}><Plus className="size-4" /> Add {def.singular.toLowerCase()}</Link>}
      />
      {sp.deleted && <Notice>Deleted.</Notice>}
      <form className="mb-4 flex flex-wrap gap-2">
        {def.search.length > 0 && (
          <div className="relative min-w-60 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-grey" />
            <input name="q" defaultValue={q} placeholder={`Search ${def.title.toLowerCase()}…`} className={`${input} pl-9`} />
          </div>
        )}
        {(def.filters ?? []).map((f) => {
          const options = f.relation ? relOpts[f.relation] ?? [] : f.options ?? [];
          const paramName = `f_${f.name.replace(/Id$/, "")}`;
          return (
            <select key={f.name} name={paramName} defaultValue={activeFilters[f.name] ?? ""} className={`${input} w-auto`} aria-label={f.label}>
              <option value="">{f.label}: all</option>
              {f.name === "countryId" && <option value="NP">Nepal</option>}
              {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          );
        })}
        <button className={btn.outline}>Apply</button>
      </form>
      <Table>
        <thead>
          <tr>
            {def.columns.map((c) => <th key={c.name}>{c.label}</th>)}
            {def.publicPath && <th className="w-10"><span className="sr-only">View</span></th>}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={def.columns.length + 1} className="py-10 text-center text-grey">Nothing here yet.</td></tr>
          )}
          {rows.map((row) => (
            <tr key={String(row.id)}>
              {def.columns.map((c, i) => {
                const v = row[c.name];
                const content =
                  c.kind === "boolean" ? <BoolDot value={Boolean(v)} /> :
                  c.kind === "relation" ? relationLabel(v) :
                  v === null || v === undefined || v === "" ? <span className="text-grey">—</span> :
                  c.kind === "enum" ? String(v).replace(/_/g, " ").toLowerCase().replace(/^\w/, (m) => m.toUpperCase()) :
                  String(v);
                return (
                  <td key={c.name}>
                    {i === 0 ? <Link href={`/admin/manage/${def.key}/${row.id}`} className="font-semibold text-forest hover:text-saffron-700 hover:underline">{content}</Link> : content}
                  </td>
                );
              })}
              {def.publicPath && (
                <td>
                  {"slug" in row && (
                    <a href={def.publicPath.replace(":slug", String(row.slug))} target="_blank" className="text-grey hover:text-forest" aria-label="View on website"><ExternalLink className="size-4" /></a>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
      <p className="mt-3 text-xs text-grey">{total} total</p>
      <Pagination page={page} pages={pages} buildHref={buildHref} />
    </>
  );
}
