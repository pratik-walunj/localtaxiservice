import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const ctaVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-saffron/50 disabled:pointer-events-none disabled:opacity-60 active:translate-y-px [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        gold: "bg-saffron text-forest shadow-[0_8px_20px_-8px_rgb(232_131_58/0.7)] hover:bg-saffron-300 hover:shadow-[0_12px_28px_-10px_rgb(232_131_58/0.8)]",
        navy: "bg-forest text-white hover:bg-forest-700",
        outline: "border border-forest/15 bg-white text-forest hover:border-forest/30 hover:bg-sand",
        outlineLight: "border border-white/25 text-white hover:border-white/50 hover:bg-white/10",
        whatsapp: "bg-[#1f9d55] text-white hover:bg-[#178a49]",
        ghost: "text-forest hover:bg-sand",
      },
      size: {
        sm: "h-9 px-4 text-sm [&_svg]:size-4",
        md: "h-11 px-5 text-[15px] [&_svg]:size-4.5",
        lg: "h-13 px-7 text-base [&_svg]:size-5",
        icon: "size-10 [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "gold", size: "md" },
  },
);

type CtaProps = VariantProps<typeof ctaVariants> & { className?: string };

export function CtaLink({ variant, size, className, ...props }: CtaProps & ComponentProps<typeof Link>) {
  return <Link className={cn(ctaVariants({ variant, size }), className)} {...props} />;
}

/** For external/protocol links (tel:, wa.me) where next/link is not appropriate. */
export function CtaAnchor({ variant, size, className, ...props }: CtaProps & ComponentProps<"a">) {
  return <a className={cn(ctaVariants({ variant, size }), className)} {...props} />;
}
