import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const greetings = [
  "Hello",
  "नमस्ते",
  "Hola",
  "Bonjour",
  "こんにちは",
  "Hallo",
  "કેમ છો",
  "Welcome",
];
const strips = [0, 1, 2, 3, 4];
const COUNT_MS = 1700;
const EXIT_MS = 1300;

/**
 * Opening curtain: greetings flick past while a counter runs to 100, then the
 * screen lifts away in staggered strips. Hidden straight away for reduced motion
 * and (via a <noscript> rule in the page head) when JavaScript is off.
 */
export function Loader() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"loading" | "leaving" | "gone">("loading");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone");
      return;
    }
    let frame = 0;
    let timer = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - progress, 2.4);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setPhase("leaving");
        timer = window.setTimeout(() => setPhase("gone"), EXIT_MS);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);

  if (phase === "gone") return null;

  const leaving = phase === "leaving";
  const greeting =
    greetings[Math.min(greetings.length - 1, Math.floor((count / 100) * greetings.length))];

  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn("app-loader fixed inset-0 z-[60]", leaving && "pointer-events-none")}
    >
      {/* Two curtains of strips: the accent one trails the dark one as they lift. */}
      {(["bg-primary", "bg-background"] as const).map((color, layer) => (
        <div key={color} aria-hidden className="absolute inset-0 grid grid-cols-5">
          {strips.map((i) => (
            <div
              key={i}
              style={{ transitionDelay: `${i * 70 + (layer === 0 ? 220 : 0)}ms` }}
              className={cn(
                color,
                "h-full transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)]",
                layer === 1 && "border-r border-line last:border-r-0",
                leaving && "-translate-y-full",
              )}
            />
          ))}
        </div>
      ))}

      <div
        className={cn(
          "relative flex h-full flex-col justify-between p-6 text-foreground transition-opacity duration-300 md:p-10",
          leaving && "opacity-0",
        )}
      >
        <div className="flex items-center justify-between font-mono text-xs tracking-widest text-muted-foreground uppercase">
          <span>
            Akhil Patel<span className="text-primary"> ✦ </span>Portfolio
          </span>
          <span>©2026</span>
        </div>

        <p
          aria-hidden
          className="text-center font-serif text-6xl leading-none italic sm:text-8xl lg:text-9xl"
        >
          {greeting}
          <span className="text-primary">.</span>
        </p>

        <div className="flex items-end justify-between gap-6">
          <div className="w-40 sm:w-64">
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Warming up the pixels
            </p>
            <div className="mt-3 h-px w-full bg-line">
              <div
                className="h-px origin-left bg-primary"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
          </div>
          <p
            aria-hidden
            className="text-outline-primary font-display text-[26vw] leading-[0.8] font-extrabold tracking-tighter tabular-nums lg:text-[17rem]"
          >
            {String(count).padStart(3, "0")}
          </p>
        </div>
      </div>
    </div>
  );
}
