import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { BOTPRESS_CHAT_URL } from "@/lib/botpress";

const TITLE = "Payal Dwivedi — BBA Student & Aspiring Entrepreneur";
const DESC =
  "Portfolio of Payal Dwivedi, a BBA student exploring entrepreneurship, business strategy, technology and startup innovation.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "interests", label: "Interests" },
  { id: "contact", label: "Contact" },
];

const FEATURES = [
  { t: "Mentorship & Guidance", d: "Experienced founders and industry experts guide early-stage entrepreneurs — helping them refine ideas, avoid common pitfalls and make confident decisions." },
  { t: "Business Planning", d: "Structured support to shape a business model, test the market, build a strategy and turn a rough idea into a workable plan." },
  { t: "Funding & Networking", d: "Connections to investors, incubation grants and a community of peers, partners and mentors that helps young startups grow." },
];

const INTERESTS = [
  { t: "Entrepreneurship", d: "How ideas become ventures." },
  { t: "Business Research", d: "Understanding markets and decisions." },
  { t: "Startup Ecosystems", d: "The networks that help startups grow." },
  { t: "Technology", d: "Tools reshaping how business works." },
  { t: "Innovation", d: "New approaches to old problems." },
];

function Index() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-xl font-semibold">
            Payal<span className="text-primary">.</span>
          </a>
          <ul className="hidden gap-8 text-sm md:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="text-muted-foreground transition-colors hover:text-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            aria-label="Toggle menu"
            className="md:hidden rounded-md border border-border px-3 py-1.5 text-sm"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
        {open && (
          <ul className="flex flex-col gap-4 border-t border-border px-6 py-4 md:hidden">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="text-muted-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main id="top">
        <section className="hero-glow relative flex min-h-screen items-center px-6 pt-24">
          <div className="mx-auto w-full max-w-6xl">
            <p className="animate-rise text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              BBA Student · Portfolio
            </p>
            <h1 className="animate-rise mt-6 text-5xl font-semibold leading-tight sm:text-7xl md:text-8xl [animation-delay:100ms]">
              Payal Dwivedi
            </h1>
            <p className="animate-rise mt-4 font-display text-2xl italic text-gradient sm:text-3xl [animation-delay:200ms]">
              Exploring Ideas. Building the Future.
            </p>
            <p className="animate-rise mt-6 max-w-xl text-lg text-muted-foreground [animation-delay:300ms]">
              I'm a BBA student curious about how businesses start, grow and innovate — with a focus on
              entrepreneurship, strategy and technology.
            </p>
            <a
              href="#projects"
              className="animate-rise mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105 [animation-delay:400ms]"
            >
              Explore my projects →
            </a>
          </div>
        </section>

        <Section id="about" eyebrow="About Me" title="Learning how ideas become businesses">
          <div className="grid gap-8 md:grid-cols-2">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I am a Bachelor of Business Administration (BBA) student with a strong interest in
              entrepreneurship, business management and innovation.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I enjoy learning how startups grow — from a first idea to a sustainable venture — and the
              strategies, people and support systems that make that journey possible.
            </p>
          </div>
        </Section>

        <Section id="projects" eyebrow="Projects" title="Featured work">
          <article className="card-surface overflow-hidden p-8 md:p-12">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-glow">
              Featured Project
            </span>
            <h3 className="mt-5 text-3xl font-semibold md:text-4xl">Startup Incubation Centre</h3>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              Incubation centres give early-stage entrepreneurs the structure, support and resources they
              need at the very start — a place to test ideas, learn the basics of running a business and
              grow with the right people around them.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((s, i) => (
                <div
                  key={s.t}
                  className="group relative overflow-hidden rounded-xl border border-border bg-secondary/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow"
                >
                  <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="font-display text-sm font-semibold text-primary">0{i + 1}</span>
                  <h4 className="mt-3 text-lg font-semibold">{s.t}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              ))}
            </div>
            <Button asChild variant="outline" size="lg" className="mt-8 w-full sm:w-auto">
              <a href={BOTPRESS_CHAT_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                Chat with Incubation AI Assistant
              </a>
            </Button>
          </article>
        </Section>

        <Section id="interests" eyebrow="Interests" title="What I'm curious about">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {INTERESTS.map((it) => (
              <div key={it.t} className="card-surface p-6">
                <div className="h-1 w-10 rounded-full bg-gradient-accent" />
                <h3 className="mt-5 text-lg font-semibold">{it.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{it.d}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let's connect">
          <div className="card-surface p-8 text-center md:p-12">
            <p className="text-lg text-muted-foreground">
              Open to conversations about entrepreneurship, startups and business ideas.
            </p>
            {/* Replace the placeholder below with the email you'd like to share publicly */}
            <a
              href="mailto:payaldwivedi1408@gmail.com"
              className="mt-6 inline-block font-display text-2xl text-gradient sm:text-3xl"
            >
              payaldwivedi1408@gmail.com
            </a>
            <div>
              <Button asChild variant="outline" size="lg" className="mt-8 w-full sm:w-auto">
                <a href={BOTPRESS_CHAT_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" />
                  Chat with Incubation AI Assistant
                </a>
              </Button>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Payal Dwivedi
      </footer>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 px-6 py-24 md:py-32">
      <div className="reveal mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
        <h2 className="mt-3 mb-12 text-4xl font-semibold md:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
