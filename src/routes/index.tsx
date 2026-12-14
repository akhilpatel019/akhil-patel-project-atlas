import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { CountUp } from "@/components/portfolio/CountUp";
import { Footer } from "@/components/portfolio/Footer";
import { Loader } from "@/components/portfolio/Loader";
import { MenuToggle, MobileMenu } from "@/components/portfolio/MobileMenu";
import { Reveal, RevealWords, useRevealPhase } from "@/components/portfolio/Reveal";
import { Parallax, ScrubText, useScaleIn } from "@/components/portfolio/ScrollFx";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { ThemeToggle } from "@/components/portfolio/ThemeToggle";
import shareAsset from "@/assets/akhil-share.jpg.asset.json";
import { useScrollFrame } from "@/hooks/use-scroll-frame";
import {
  aboutParagraphs,
  journey,
  marqueeBottom,
  marqueeTop,
  principles,
  profile,
  projects,
  seo,
  siteUrl,
  skills,
  stats,
} from "@/data/portfolio";

const shareImage = `${siteUrl}${shareAsset.url}`;

const personSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: `${profile.name} — Portfolio`,
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#page`,
      url: `${siteUrl}/`,
      name: seo.title,
      description: seo.description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      description: profile.intro,
      url: `${siteUrl}/`,
      image: shareImage,
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      sameAs: [profile.github],
      worksFor: { "@type": "Organization", name: profile.companies[0] },
      knowsAbout: seo.knowsAbout,
    },
  ],
};

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: `${siteUrl}/` },
      { property: "og:image", content: shareImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: seo.shareImageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: seo.title },
      { name: "twitter:description", content: seo.description },
      { name: "twitter:image", content: shareImage },
      { name: "twitter:image:alt", content: seo.shareImageAlt },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: Index,
});

const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const pad = (n: number) => String(n).padStart(2, "0");

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Loader />
      <SmoothScroll />
      <ScrollProgress />
      <div
        aria-hidden
        className="grain pointer-events-none fixed inset-0 z-50 opacity-[0.07] mix-blend-overlay"
      />
      <Header />
      {/* Sits above the footer and slides away to uncover it */}
      <main className="relative z-10 rounded-b-[2.5rem] bg-background shadow-2xl">
        <Hero />
        <Ticker />
        <About />
        <Skills />
        <Journey />
        <Work />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-colors delay-300 duration-200 motion-reduce:delay-0 ${
          open
            ? "border-transparent bg-transparent text-primary-foreground"
            : "border-line bg-background/80 backdrop-blur-md"
        }`}
      >
        {/* Phones: menu button left, name centred, look switch right. Wider screens: name, links, actions. */}
        <div className="mx-auto grid h-16 max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 md:flex md:justify-between md:px-10">
          <div className="md:hidden">
            <MenuToggle open={open} onToggle={() => setOpen((value) => !value)} />
          </div>
          <a
            href="#home"
            onClick={close}
            className="justify-self-center font-display text-base font-bold tracking-tight md:text-sm"
          >
            AKHIL<span className={open ? undefined : "text-primary"}>.</span>
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
            {nav.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                className="group font-mono text-xs tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground"
              >
                <span className="mr-1.5 text-primary">{pad(i + 1)}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 justify-self-end">
            <ThemeToggle />
            <a
              href={`mailto:${profile.email}`}
              className="hidden h-10 items-center rounded-full bg-primary px-5 font-mono text-xs font-medium tracking-wider text-primary-foreground uppercase transition-transform hover:-translate-y-0.5 md:inline-flex"
            >
              Hire me
            </a>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} items={nav} />
    </>
  );
}

function useGreeting() {
  const [greeting, setGreeting] = useState("Hello");
  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening");
  }, []);
  return greeting;
}

function SpinningBadge() {
  return (
    <div className="relative size-28 md:size-36">
      <svg viewBox="0 0 200 200" className="animate-spin-slow size-full" aria-hidden>
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="99" className="fill-primary" />
        <text className="fill-primary-foreground font-mono text-[17px] font-medium tracking-[0.22em] uppercase">
          <textPath href="#badge-circle">Available for new projects ✦ Open to freelance ✦</textPath>
        </text>
      </svg>
      <ArrowUpRight
        className="absolute inset-0 m-auto size-9 text-primary-foreground md:size-11"
        aria-hidden
      />
      <span className="sr-only">Available for new projects</span>
    </div>
  );
}

function Hero() {
  const greeting = useGreeting();
  const firstLine = useRef<HTMLSpanElement>(null);
  const secondLine = useRef<HTMLSpanElement>(null);
  const photo = useRef<HTMLDivElement>(null);

  // The two halves of the name drift apart and the photo floats up as the page scrolls.
  useScrollFrame(() => {
    const p = Math.min(1, window.scrollY / window.innerHeight);
    if (firstLine.current) firstLine.current.style.transform = `translate3d(${-p * 14}%, 0, 0)`;
    if (secondLine.current) secondLine.current.style.transform = `translate3d(${p * 14}%, 0, 0)`;
    if (photo.current)
      photo.current.style.transform = `translate3d(0, ${-p * 90}px, 0) rotate(${-p * 8}deg)`;
  });

  return (
    <section
      id="home"
      className="relative mx-auto max-w-[1400px] px-5 pt-28 pb-16 md:px-10 md:pt-36 md:pb-24"
    >
      <div className="flex items-center justify-between font-mono text-xs tracking-widest text-muted-foreground uppercase">
        <p className="inline-flex items-center gap-3 rounded-full border border-primary/50 bg-primary/10 py-1.5 pr-5 pl-1.5 text-xs text-foreground sm:text-sm">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 font-semibold text-primary-foreground">
            <span
              aria-hidden
              className="size-1.5 animate-pulse rounded-full bg-primary-foreground"
            />
            {greeting}
          </span>
          — I'm
        </p>
        <span className="hidden sm:inline lg:hidden">Portfolio / 2026</span>
      </div>

      <div className="relative mt-6 md:mt-10">
        <h1 className="font-display leading-[0.86] font-extrabold tracking-tighter uppercase">
          <span className="block overflow-y-clip pb-[0.06em]">
            <span className="animate-rise block [animation-delay:1.9s]">
              <span
                ref={firstLine}
                className="block text-[19vw] will-change-transform lg:text-[13.5rem]"
              >
                Akhil
              </span>
            </span>
          </span>
          <span className="block overflow-y-clip pb-[0.06em]">
            <span className="animate-rise block [animation-delay:2.05s]">
              <span
                ref={secondLine}
                className="text-outline block text-right text-[19vw] will-change-transform lg:text-[13.5rem]"
              >
                Patel<span className="text-outline-primary">.</span>
              </span>
            </span>
          </span>
        </h1>

        {/* Arched portrait tucked between the two lines of the name */}
        <div className="relative mx-auto mt-10 w-56 lg:absolute lg:-top-16 lg:right-0 lg:mx-0 lg:mt-0 lg:w-56 lg:rotate-3">
          <div ref={photo} className="will-change-transform">
            <div className="overflow-hidden rounded-t-full border border-line bg-surface">
              <img
                src="/hero-port-img.webp"
                alt="Portrait of Akhil Patel in a field of yellow flowers"
                width={1000}
                height={1000}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -right-10 -bottom-10 md:-right-16 md:-bottom-14 lg:right-auto lg:-bottom-12 lg:-left-20">
              <SpinningBadge />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-10 border-t border-line pt-8 md:grid-cols-12 lg:mt-16">
        <p className="font-serif text-3xl leading-tight italic md:col-span-4 md:text-4xl">
          <span className="text-primary">&gt;</span> {profile.role}
        </p>
        <div className="md:col-span-5">
          <p className="text-lg leading-relaxed text-muted-foreground">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              See the work
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              Get in touch
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
        <div className="md:col-span-3">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Experience at
          </p>
          <ul className="mt-4 space-y-2 font-display text-sm font-medium">
            {profile.companies.map((company) => (
              <li key={company} className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-primary" />
                {company}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function MarqueeRow({
  items,
  reverse,
  outlined,
}: {
  items: string[];
  reverse?: boolean;
  outlined?: boolean;
}) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="flex">
      <div
        className={`flex w-max shrink-0 items-center group-hover:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {loop.map((item, i) => (
          <span key={i} className="flex items-center">
            <span
              className={
                outlined
                  ? "text-outline font-display text-4xl font-extrabold uppercase md:text-6xl"
                  : "font-display text-4xl font-extrabold uppercase md:text-6xl"
              }
            >
              {item}
            </span>
            <span className="mx-6 text-2xl text-primary md:mx-10">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Ticker() {
  const section = useRef<HTMLElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  // On top of their own drift, the two rows slide against each other with the scroll.
  useScrollFrame(() => {
    if (!section.current) return;
    const rect = section.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
    if (top.current) top.current.style.transform = `translate3d(${-p * 260}px, 0, 0)`;
    if (bottom.current) bottom.current.style.transform = `translate3d(${-(1 - p) * 260}px, 0, 0)`;
  });

  return (
    <section
      ref={section}
      aria-hidden
      className="group -rotate-1 space-y-4 overflow-hidden border-y border-line bg-surface py-8 [--outline-fill:var(--surface)]"
    >
      <div ref={top} className="will-change-transform">
        <MarqueeRow items={marqueeTop} />
      </div>
      <div ref={bottom} className="will-change-transform">
        <MarqueeRow items={marqueeBottom} reverse outlined />
      </div>
    </section>
  );
}

function SectionHeading({
  index,
  label,
  lead,
  accent,
}: {
  index: number;
  label: string;
  lead: string;
  accent: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const phase = useRevealPhase(ref);
  const leadWords = lead.split(" ").length;
  return (
    <div ref={ref}>
      <div className="flex items-center gap-4 font-mono text-xs tracking-widest text-muted-foreground uppercase">
        <span className="text-primary">{pad(index)}</span>
        <span
          className={`h-px w-12 origin-left bg-line ${phase !== "idle" ? "transition-transform duration-700" : ""} ${
            phase === "hidden" ? "scale-x-0" : ""
          }`}
        />
        <span>{label}</span>
      </div>
      <h2 className="mt-6 font-display text-4xl leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-7xl">
        <RevealWords text={lead} phase={phase} />
        <span className="font-serif text-[1.18em] font-normal tracking-normal text-primary italic">
          <RevealWords text={`${accent}.`} phase={phase} startAt={leadWords} />
        </span>
      </h2>
    </div>
  );
}

const sectionClass = "mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36";

function About() {
  return (
    <section id="about" className={sectionClass}>
      <SectionHeading index={1} label="About" lead="Code with" accent="intent" />

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            {aboutParagraphs.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "text-foreground" : undefined}>
                {i === 0 ? <ScrubText text={paragraph} /> : paragraph}
              </p>
            ))}
          </div>
          <p className="mt-8 font-serif text-4xl text-primary italic">— Akhil</p>
        </Reveal>

        <Parallax speed={-0.06} className="lg:col-span-7">
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {principles.map((item, i) => (
              <Reveal key={item.title} delay={i * 110} from="zoom" className="bg-background">
                <article className="group h-full p-7 transition-colors hover:bg-primary hover:text-primary-foreground md:p-9">
                  <p className="font-mono text-xs tracking-widest text-primary transition-colors group-hover:text-primary-foreground">
                    /{pad(i + 1)}
                  </p>
                  <h3 className="mt-8 font-display text-xl leading-snug font-bold">{item.title}</h3>
                  <p className="mt-3 text-muted-foreground transition-colors group-hover:text-primary-foreground">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Parallax>
      </div>

      <Reveal className="mt-20">
        <dl className="grid grid-cols-2 gap-y-10 border-y border-line py-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse gap-2 lg:border-l lg:border-line lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                {stat.label}
              </dt>
              <dd className="font-display text-5xl font-extrabold tracking-tighter tabular-nums md:text-7xl">
                <CountUp value={stat.value} decimals={stat.decimals} />
                <span className="text-primary">{stat.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function Skills() {
  const band = useRef<HTMLElement>(null);
  useScaleIn(band);
  return (
    <section
      ref={band}
      id="skills"
      className="border-y border-line bg-surface will-change-transform"
    >
      <div className={sectionClass}>
        <SectionHeading index={2} label="Skills" lead="Tools that" accent="ship" />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <li key={skill.name} className="bg-surface">
              <Reveal delay={(i % 4) * 90} from="flip" className="h-full">
                <div className="group flex h-full min-h-48 flex-col p-6 transition-colors hover:bg-foreground hover:text-background">
                  <div className="flex items-center justify-between font-mono text-xs tracking-widest uppercase">
                    <span className="text-muted-foreground transition-colors group-hover:text-background">
                      {pad(i + 1)}
                    </span>
                    <span className="rounded-full border border-line px-2.5 py-1 text-primary transition-colors group-hover:border-background group-hover:text-background">
                      {skill.tag}
                    </span>
                  </div>
                  <h3 className="mt-auto pt-10 font-display text-xl font-bold">{skill.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground transition-colors group-hover:text-background">
                    {skill.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Journey() {
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  // A line draws itself down the timeline as the visitor reads through it.
  useScrollFrame(() => {
    if (!list.current || !line.current) return;
    const rect = list.current.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.6 - rect.top) / rect.height));
    line.current.style.transform = `scaleY(${progress})`;
  });

  return (
    <section id="journey" className={sectionClass}>
      <SectionHeading index={3} label="Journey" lead="The road" accent="so far" />
      <ol ref={list} className="relative mt-14 border-t border-line md:pl-10">
        <span aria-hidden className="absolute top-0 bottom-0 left-0 hidden w-px bg-line md:block">
          <span ref={line} className="block h-full w-[3px] -translate-x-px origin-top bg-primary" />
        </span>
        {journey.map((step) => (
          <li key={step.title} className="border-b border-line">
            <Reveal>
              <div className="grid gap-4 py-9 md:grid-cols-12 md:gap-8 md:py-12">
                <div className="md:col-span-3">
                  <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    {step.period}
                  </p>
                  {step.current && (
                    <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 font-mono text-[11px] font-medium tracking-widest text-primary-foreground uppercase">
                      <span className="size-1.5 animate-pulse rounded-full bg-primary-foreground" />
                      Current
                    </span>
                  )}
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-display text-2xl leading-tight font-bold md:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-serif text-2xl text-primary italic">{step.place}</p>
                </div>
                <p className="leading-relaxed text-muted-foreground md:col-span-4">{step.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Work() {
  const band = useRef<HTMLElement>(null);
  useScaleIn(band);
  return (
    <section ref={band} id="work" className="border-y border-line bg-surface will-change-transform">
      <div className={sectionClass}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading index={4} label="Work" lead="Selected" accent="work" />
          <p className="max-w-xs text-muted-foreground">
            Client projects designed &amp; developed end-to-end.
          </p>
        </div>

        <ul className="mt-14 border-t border-line">
          {projects.map((project, i) => (
            <li key={project.url} className="border-b border-line">
              <Reveal from={i % 2 === 0 ? "left" : "right"}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 px-2 py-8 transition-[padding,background-color,color] duration-300 hover:bg-primary hover:px-6 hover:text-primary-foreground focus-visible:bg-primary focus-visible:px-6 focus-visible:text-primary-foreground focus-visible:outline-hidden md:grid-cols-[4rem_minmax(0,1.4fr)_minmax(0,1fr)_auto] md:py-10"
                >
                  <span className="hidden font-mono text-xs tracking-widest text-muted-foreground transition-colors group-hover:text-primary-foreground group-focus-visible:text-primary-foreground md:block">
                    {pad(i + 1)}
                  </span>
                  <h3 className="min-w-0 font-display text-2xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    {project.name}
                  </h3>
                  <span className="col-start-2 row-start-1 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300 group-hover:rotate-45 group-hover:border-primary-foreground md:col-start-4 md:size-14">
                    <ArrowUpRight className="size-5" />
                  </span>
                  <div className="col-span-2 min-w-0 md:col-span-1 md:col-start-3 md:row-start-1">
                    <p className="text-muted-foreground transition-colors group-hover:text-primary-foreground group-focus-visible:text-primary-foreground">
                      {project.text}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-3 py-1 font-mono text-[11px] tracking-widest uppercase transition-colors group-hover:border-primary-foreground group-focus-visible:border-primary-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-muted-foreground">
          More experiments on{" "}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
          >
            GitHub ↗
          </a>
        </p>
      </div>
    </section>
  );
}

function Contact() {
  const details = [
    { label: "Phone", value: profile.phone, href: profile.phoneHref, external: false },
    { label: "GitHub", value: profile.githubHandle, href: profile.github, external: true },
    { label: "Resume", value: "View CV", href: profile.resume, external: true },
  ];
  return (
    <section id="contact" className={sectionClass}>
      <SectionHeading
        index={5}
        label="Contact"
        lead="Let's build something"
        accent="worth shipping"
      />
      <Reveal>
        <p className="mt-8 max-w-xl text-lg text-muted-foreground">
          Have a project in mind, or just want to say hi? My inbox is always open.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="group mt-12 flex items-center justify-between gap-4 border-y border-line py-8 transition-colors hover:border-primary hover:text-primary md:py-12"
        >
          <span className="min-w-0 font-display text-[5.2vw] font-bold tracking-tight break-all sm:text-3xl lg:text-5xl">
            {profile.email}
          </span>
          <ArrowUpRight className="size-8 shrink-0 transition-transform group-hover:rotate-45 md:size-14" />
        </a>
      </Reveal>

      <Reveal className="mt-10">
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {details.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                {item.label}
              </dt>
              <dd className="mt-2">
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="font-display text-lg font-medium underline-offset-4 hover:text-primary hover:underline"
                >
                  {item.value}
                  {item.external && " ↗"}
                </a>
              </dd>
            </div>
          ))}
          <div>
            <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Open for
            </dt>
            <dd className="mt-2 font-display text-lg font-medium">{profile.openFor}</dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}
