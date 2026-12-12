import { useRef } from "react";
import { useScrollFrame } from "@/hooks/use-scroll-frame";

/** Thin bar across the top that fills as the visitor moves down the page. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
  });

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-primary" />
    </div>
  );
}
