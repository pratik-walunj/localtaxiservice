import { Headset, MapPinned, Mountain } from "lucide-react";
import { formatPhone, telHref } from "@/lib/format";
import type { ContactInfo } from "@/lib/site";

export function AnnouncementBar({ contact, message }: { contact: ContactInfo; message?: string | null }) {
  const tel = telHref(contact.phone);
  return (
    <div className="bg-forest-950 text-[12.5px] text-white/75">
      <div className="container-x flex h-9 items-center justify-between gap-4">
        <ul className="flex min-w-0 items-center gap-5">
          <li className="flex items-center gap-1.5 truncate">
            <MapPinned className="size-3.5 shrink-0 text-saffron" aria-hidden />
            <span className="truncate">{message || "Multi-city taxi services"}</span>
          </li>
          <li className="hidden items-center gap-1.5 md:flex">
            <Mountain className="size-3.5 text-saffron" aria-hidden />
            India &amp; Nepal transportation
          </li>
        </ul>
        {tel ? (
          <a href={tel} className="flex shrink-0 items-center gap-1.5 font-medium text-white transition-colors hover:text-saffron">
            <Headset className="size-3.5 text-saffron" aria-hidden />
            <span className="hidden sm:inline text-white/60">Booking assistance:</span>
            {contact.phoneDisplay || formatPhone(contact.phone)}
          </a>
        ) : (
          <span className="hidden shrink-0 items-center gap-1.5 sm:flex">
            <Headset className="size-3.5 text-saffron" aria-hidden />
            Booking assistance 7 days a week
          </span>
        )}
      </div>
    </div>
  );
}
