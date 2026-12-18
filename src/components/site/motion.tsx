"use client";

import { LazyMotion, MotionConfig, useInView } from "framer-motion";
import { Children, createContext, useContext, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const loadFeatures = () => import("./motion-features").then((m) => m.default);

/**
 * Animation features load in the background after the page (LazyMotion), so they don't
 * delay first paint. Components use `m.div` instead of `motion.div`; `strict` flags any slip.
 * Also honours the user's reduced-motion preference everywhere.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/*
 * Scroll reveals use CSS keyframes (tw-animate-css) triggered by an IntersectionObserver.
 * CSS animations always run to completion, so content can never be left half-faded the way
 * a JS-driven tween can when it is interrupted. `.reveal-pending` is forced visible for
 * visitors without JavaScript (see the <noscript> style in the root layout).
 */
const VIEWPORT = { once: true, margin: "0px 0px -60px 0px" } as const;
const ANIM = "animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out fill-mode-both motion-reduce:animate-none";

/** Fade-and-rise when scrolled into view (runs once). */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, VIEWPORT);
  return (
    <div ref={ref} className={cn(inView ? ANIM : "reveal-pending opacity-0", className)} style={inView && delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}

const StaggerState = createContext<{ inView: boolean; step: number } | null>(null);
const StaggerIndex = createContext(0);

/** Staggered children reveal for grids. */
export function Stagger({ children, className, stagger = 0.06 }: { children: ReactNode; className?: string; stagger?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, VIEWPORT);
  return (
    <div ref={ref} className={className}>
      <StaggerState.Provider value={{ inView, step: stagger }}>
        {Children.map(children, (child, i) => (
          <StaggerIndex.Provider value={i}>{child}</StaggerIndex.Provider>
        ))}
      </StaggerState.Provider>
    </div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  const state = useContext(StaggerState);
  const i = useContext(StaggerIndex);
  const shown = state?.inView ?? true;
  return (
    <div
      className={cn(shown ? ANIM : "reveal-pending opacity-0", className)}
      style={shown && state ? { animationDelay: `${Math.min(i, 10) * state.step}s` } : undefined}
    >
      {children}
    </div>
  );
}

/** Entrance animation on mount (used above the fold, e.g. hero). Pure CSS: no hydration needed to show it. */
export function FadeIn({ children, delay = 0, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <div className={cn("animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out fill-mode-both motion-reduce:animate-none", className)} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
