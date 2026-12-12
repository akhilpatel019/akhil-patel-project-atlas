import { useRef, type ReactNode, type RefObject } from "react";
import { useScrollFrame } from "@/hooks/use-scroll-frame";
import { cn } from "@/lib/utils";

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** Words brighten one by one as the paragraph travels up the screen. Fully visible without JS. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = clamp((vh * 0.88 - rect.top) / (vh * 0.45 + rect.height));
    const words = el.children;
    const lit = progress * (words.length + 4);
    for (let i = 0; i < words.length; i++) {
      (words[i] as HTMLElement).style.opacity = String(0.18 + 0.82 * clamp((lit - i) / 4));
    }
  });

  return (
    <span ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </span>
  );
}

/** Content drifts slightly slower or faster than the page (wide screens only). */
export function Parallax({
  children,
  className,
  speed = 0.08,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    if (window.innerWidth < 1024) {
      el.style.transform = "";
      return;
    }
    // offsetTop-free measure: undo our own shift so the value does not feed back.
    const current = Number(el.dataset["shift"] ?? 0);
    const rect = el.getBoundingClientRect();
    const centre = rect.top - current + rect.height / 2;
    const shift = (centre - window.innerHeight / 2) * speed;
    el.dataset["shift"] = String(shift);
    el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
  });

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

/** A full-width band grows from a rounded card to full bleed as it enters the screen. */
export function useScaleIn(ref: RefObject<HTMLElement | null>) {
  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const vh = window.innerHeight;
    const p = clamp((vh - el.getBoundingClientRect().top) / (vh * 0.7));
    const eased = 1 - Math.pow(1 - p, 3);
    el.style.transformOrigin = "50% 0";
    el.style.transform = p >= 1 ? "" : `scale(${(0.9 + 0.1 * eased).toFixed(4)})`;
    el.style.borderRadius = p >= 1 ? "" : `${((1 - eased) * 48).toFixed(1)}px`;
  });
}
