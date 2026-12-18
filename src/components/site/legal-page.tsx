import { notFound } from "next/navigation";
import { PageHero, Prose } from "@/components/site/blocks";
import { getContentPage } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";

export async function legalMetadata(slug: string) {
  const p = await getContentPage(slug);
  if (!p) return {};
  return buildMetadata({ title: p.seoTitle || p.title, description: p.seoDescription || `${p.title} for Local Taxi Service.`, path: `/${slug}` });
}

export async function LegalPage({ slug }: { slug: string }) {
  const p = await getContentPage(slug);
  if (!p) notFound();
  return (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: p.title, path: `/${slug}` }]} title={p.title} description={`Last updated ${formatDate(p.updatedAt)}`} />
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x max-w-3xl">
          <Prose text={p.body} />
        </div>
      </section>
    </>
  );
}
