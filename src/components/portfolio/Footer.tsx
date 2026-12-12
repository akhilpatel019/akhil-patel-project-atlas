import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";

const menu = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const elsewhere = [
  { label: "GitHub", href: profile.github },
  { label: "Resume", href: profile.resume },
  { label: "Email", href: `mailto:${profile.email}` },
];

function useIndiaTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date()),
      );
    format();
    const id = window.setInterval(format, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

const columnTitle = "font-mono text-xs tracking-widest uppercase opacity-70";
const footerLink =
  "group inline-flex items-center gap-1 font-display text-base font-medium underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-hidden";

/** Full-colour closing block that the page slides away to uncover. */
export function Footer() {
  const time = useIndiaTime();
  const wordmark = profile.name.toUpperCase().split("");

  return (
    <footer className="bottom-0 z-0 overflow-hidden bg-primary text-primary-foreground [@media(min-height:760px)]:sticky">
      <div className="mx-auto max-w-[1400px] px-5 pt-16 pb-6 md:px-10 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className={columnTitle}>One last thing</p>
            <p className="mt-4 font-serif text-5xl leading-[0.95] italic sm:text-6xl">
              Got an idea?
              <br />
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-3 underline decoration-2 underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
              >
                Let's talk
                <ArrowUpRight className="size-10 transition-transform duration-300 group-hover:rotate-45 sm:size-12" />
              </a>
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className={columnTitle}>Menu</p>
            <ul className="mt-4 space-y-2">
              {menu.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={footerLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className={columnTitle}>Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {elsewhere.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className={footerLink}
                  >
                    {item.label}
                    <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className={columnTitle}>My time in India</p>
            <p className="mt-4 font-display text-xl font-bold whitespace-nowrap uppercase tabular-nums">
              {time || "--:--:--"}
            </p>
            <p className="mt-2 flex items-center gap-2 font-mono text-xs tracking-widest uppercase">
              <span className="size-2 animate-pulse rounded-full bg-primary-foreground" />
              {profile.openFor}
            </p>
          </div>
        </div>

        {/* Oversized name: each letter hops when the pointer passes over it */}
        <p
          aria-label={profile.name}
          className="mt-14 flex justify-between font-display text-[11.5vw] leading-[0.85] font-extrabold tracking-tighter whitespace-nowrap select-none min-[1400px]:text-[10.2rem]"
        >
          {wordmark.map((letter, i) =>
            letter === " " ? (
              <span key={i} aria-hidden className="w-[0.25em]" />
            ) : (
              <span
                key={i}
                aria-hidden
                className="inline-block transition-transform duration-300 ease-out hover:-translate-y-[0.14em] hover:-rotate-6"
              >
                {letter}
              </span>
            ),
          )}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-primary-foreground/30 pt-5 font-mono text-xs tracking-widest uppercase">
          <span>© 2026 {profile.name}</span>
          <span className="hidden sm:inline">Designed &amp; built with intent</span>
          <a
            href="#home"
            className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
          >
            Back to top
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-300 group-hover:-translate-y-1">
              <ArrowUp className="size-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
