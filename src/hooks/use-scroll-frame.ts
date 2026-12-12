import { useEffect, useRef } from "react";

/**
 * Runs `update` once per animation frame while the page scrolls or resizes.
 * Does nothing for visitors who prefer reduced motion.
 */
export function useScrollFrame(update: () => void) {
  const latest = useRef(update);
  latest.current = update;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const run = () => {
      frame = 0;
      latest.current();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
}
