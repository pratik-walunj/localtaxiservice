import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/site/cta";

export default function NotFound() {
  return (
    <section className="bg-topo flex min-h-[60vh] items-center bg-forest py-20 text-white">
      <div className="container-x max-w-2xl text-center">
        <p className="font-heading text-7xl font-semibold text-saffron">404</p>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">Looks like a wrong turn</h1>
        <p className="mt-3 text-white/70">The page you are looking for doesn&apos;t exist or has moved. Let&apos;s get you back on the road.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <CtaLink href="/" variant="gold">Back to home</CtaLink>
          <CtaLink href="/taxi-service" variant="outlineLight">Find your city <ArrowRight /></CtaLink>
        </div>
      </div>
    </section>
  );
}
