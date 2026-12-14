import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";

type MenuItem = { label: string; href: string };

const elsewhere = [
  { label: "GitHub", href: profile.github, external: true },
  { label: "Resume", href: profile.resume, external: true },
  { label: "Call", href: profile.phoneHref, external: false },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Round two-bar button that morphs into a cross while the phone menu is open. */
export function MenuToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      className="relative inline-flex size-10 items-center justify-center rounded-full border border-current/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current md:hidden"
    >
      <span
        aria-hidden
        className={`absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
          open ? "rotate-45" : "-translate-y-[3px]"
        }`}
      />
      <span
        aria-hidden
        className={`absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
          open ? "-rotate-45" : "translate-y-[3px]"
        }`}
      />
    </button>
  );
}

/** Full-colour phone menu that floods the screen in a circle growing out of the menu button. */
export function MobileMenu({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: MenuItem[];
}) {
  // While open: the page behind stays put, Escape closes, and widening to desktop closes.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onWiden = () => {
      if (desktop.matches) onClose();
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWiden);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWiden);
    };
  }, [open, onClose]);

  const rise = (order: number) => ({
    className: `transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
      open ? "translate-y-0" : "translate-y-[115%]"
    }`,
    style: { transitionDelay: open ? `${220 + order * 70}ms` : "0ms" },
  });

  return (
    <div
      id="mobile-menu"
      inert={!open}
      data-lenis-prevent
      className={`fixed inset-0 z-30 overflow-x-hidden overflow-y-auto overscroll-contain bg-primary text-primary-foreground transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none md:hidden ${
        open
          ? "visible [clip-path:circle(150%_at_2.5rem_2rem)]"
          : "invisible [clip-path:circle(0%_at_2.5rem_2rem)]"
      }`}
    >
      {/* Clipping box: the spinning mark hangs off the edge and must not add scroll area. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="animate-spin-slow absolute -right-20 bottom-16 font-display text-[18rem] leading-none opacity-10">
          ✦
        </span>
      </div>

      <div className="relative flex min-h-full flex-col px-5 pt-[4.5rem] pb-5">
        <nav aria-label="Mobile">
          <ul className="border-t border-current/25">
            {items.map((item, i) => (
              <li key={item.href} className="overflow-hidden border-b border-current/25">
                <a
                  href={item.href}
                  onClick={onClose}
                  style={rise(i).style}
                  className={`group flex items-center justify-between gap-4 py-2 focus-visible:outline-hidden ${rise(i).className}`}
                >
                  <span className="flex min-w-0 items-start gap-3">
                    <span className="pt-1 font-mono text-[11px] tracking-widest opacity-70">
                      {pad(i + 1)}
                    </span>
                    <span className="font-display text-[11vw] leading-none font-extrabold tracking-tighter uppercase group-focus-visible:underline sm:text-6xl">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="size-6 shrink-0 transition-transform duration-300 group-active:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto shrink-0 overflow-hidden pt-5">
          <div {...rise(items.length)}>
            <a
              href={`mailto:${profile.email}`}
              onClick={onClose}
              className="flex h-12 items-center justify-between rounded-full bg-primary-foreground pr-2 pl-6 font-mono text-xs font-medium tracking-widest text-primary uppercase"
            >
              Hire me
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
            <div className="mt-4 font-mono text-[11px] tracking-widest uppercase">
              <ul className="flex justify-between gap-4 px-2">
                {elsewhere.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="underline underline-offset-4"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
