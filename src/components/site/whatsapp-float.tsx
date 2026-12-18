import { WhatsAppIcon } from "@/components/site/brand-icons";
import { whatsappHref } from "@/lib/format";
import type { ContactInfo } from "@/lib/site";

/** Floating WhatsApp button on tablet/desktop (phones use the sticky bottom bar). Hidden until a number is set. */
export function WhatsAppFloat({ contact }: { contact: ContactInfo }) {
  const wa = whatsappHref(contact.whatsapp, `Hello ${contact.businessName}, I would like to book a taxi.`);
  if (!wa) return null;
  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 hidden items-center gap-2 rounded-full bg-[#1f9d55] p-3.5 text-white shadow-[0_10px_30px_-8px_rgb(18_59_53/0.5)] transition hover:bg-[#178a49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f9d55] md:flex lg:pr-5"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden text-sm font-semibold lg:inline">WhatsApp us</span>
    </a>
  );
}
