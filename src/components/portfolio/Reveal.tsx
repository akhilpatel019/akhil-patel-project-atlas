import { Fragment, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";

export type RevealPhase = "idle" | "hidden" | "shown";

/**
 * Tracks whether an element has scrolled into view. Content already on screen
 * (and everything without JavaScript or with reduced motion) stays "idle" and is never hidden.
 */
export function useRevealPhase(ref: RefObject<HTMLElement | null>): RevealPhase {
  const [phase, setPhase] = useState<RevealPhase>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setPhase("hidden");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPhase("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return phase;
}

const hiddenFrom = {
  up: "translate-y-14 opacity-0 blur-sm",
  left: "-translate-x-16 opacity-0 blur-sm",
  right: "translate-x-16 opacity-0 blur-sm",
  zoom: "scale-90 opacity-0 blur-sm",
  flip: "[transform:perspective(900px)_rotateX(-28deg)_translateY(3.5rem)] opacity-0 blur-sm",
};

/** Animates content in as it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: keyof typeof hiddenFrom;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const phase = useRevealPhase(ref);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: phase === "shown" ? `${delay}ms` : "0ms" }}
      className={cn(
        phase !== "idle" &&
          "origin-top transition-[opacity,transform,translate,scale,filter] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]",
        phase === "hidden" && "will-change-[transform,opacity]",
        phase === "hidden" && hiddenFrom[from],
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Splits a line into words that slide up from behind a mask, one after another. */
export function RevealWords({
  text,
  phase,
  startAt = 0,
  wordClassName,
}: {
  text: string;
  phase: RevealPhase;
  startAt?: number;
  wordClassName?: string;
}) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className="-mx-[0.08em] -mb-[0.16em] inline-block overflow-hidden px-[0.08em] pb-[0.16em] align-bottom">
            <span
              style={{ transitionDelay: phase === "shown" ? `${(startAt + i) * 90}ms` : "0ms" }}
              className={cn(
                "inline-block",
                phase !== "idle" &&
                  "transition-[transform,translate,rotate,opacity] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]",
                phase === "hidden" && "translate-y-[115%] rotate-6 opacity-0",
                wordClassName,
              )}
            >
              {word}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}
