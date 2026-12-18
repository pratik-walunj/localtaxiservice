import { PageHero } from "@/components/site/blocks";
import { MediaImage } from "@/components/site/media-image";
import { buildMetadata } from "@/lib/seo";
import { allStockPhotos } from "@/lib/stock-images";

export const generateMetadata = () =>
  buildMetadata({ title: "Photo credits", description: "Credits for the stock photography used on this website.", path: "/photo-credits", noIndex: true });

export default function PhotoCredits() {
  const photos = allStockPhotos();
  return (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "Photo credits", path: "/photo-credits" }]} title="Photo credits" description="Scenery and destination photos on this site are from Unsplash photographers, used under the Unsplash License. Vehicle photos marked “Representative photo” show a similar type of vehicle, not a specific car from our fleet." />
      <section className="section-y bg-white">
        <ul className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((p) => (
            <li key={p.url} className="card-surface overflow-hidden">
              <div className="relative aspect-[4/3]">
                <MediaImage src={p.url} alt={p.alt} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
              </div>
              <p className="p-4 text-sm text-grey">
                <span className="block font-medium text-forest">{p.alt}</span>
                Photo by {p.credit} on{" "}
                <a href="https://unsplash.com/license" target="_blank" rel="noopener" className="underline">
                  Unsplash
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
