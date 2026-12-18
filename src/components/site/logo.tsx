import Link from "next/link";
import { cn } from "@/lib/utils";

/** Brand mark: a gold road curve inside a navy roundel. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-10", className)} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#123B35" />
      <path d="M12 31c0-7 4-9.5 8-11.5s8-4.5 8-11.5" fill="none" stroke="#E8833A" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M12 31c0-7 4-9.5 8-11.5s8-4.5 8-11.5" fill="none" stroke="#123B35" strokeWidth="1.1" strokeDasharray="2.2 2.6" strokeLinecap="round" />
      <circle cx="28" cy="8" r="2.4" fill="#FFFFFF" />
    </svg>
  );
}

export function Logo({ name = "Local Taxi Service", tone = "dark", className }: { name?: string; tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label={`${name} — home`}>
      <LogoMark className="size-9 transition-transform duration-300 group-hover:-rotate-6 sm:size-10" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-heading text-[17px] font-bold tracking-tight whitespace-nowrap sm:text-lg", tone === "dark" ? "text-forest" : "text-white")}>
          {name}
        </span>
        <span className={cn("mt-1 text-[10px] font-semibold tracking-[0.22em] uppercase", tone === "dark" ? "text-saffron-700" : "text-saffron")}>
          India · Nepal
        </span>
      </span>
    </Link>
  );
}
