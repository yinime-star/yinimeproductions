import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBand } from "@/components/CtaBand";
import { projects } from "@/data/projects";
import heroCyclist from "@/assets/hero-cyclist.jpg";
import heroMortar from "@/assets/hero-mortar.jpg";
import heroDrummerColor from "@/assets/hero-drummer-color.jpg";
import heroDrummerBw from "@/assets/hero-drummer-bw.jpg";

const HERO_SLIDES = [
  { src: heroDrummerColor, alt: "Dagomba drummer in traditional smock at a festival in Tamale" },
  { src: heroMortar, alt: "Elder woman carrying a wooden mortar in northern Ghana" },
  { src: heroCyclist, alt: "Man on a bicycle beneath a neem tree in Tamale" },
  { src: heroDrummerBw, alt: "Black and white portrait of a drummer mid-performance" },
];

const services = [
  { n: "01", name: "Documentary Filmmaking" },
  { n: "02", name: "Video Production" },
  { n: "03", name: "Event Coverage" },
  { n: "04", name: "Creative Direction" },
];

const Index = () => {
  const featured = projects.slice(0, 3);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0">
          {HERO_SLIDES.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              className={`absolute inset-0 w-full h-full object-cover ken-burns transition-opacity duration-[1600ms] ease-in-out ${
                i === slide ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>

        <div className="relative h-full container-wide flex flex-col justify-end pb-16 md:pb-24">
          <p className="eyebrow mb-6 animate-fade-up">Yinime Productions · Tamale, Ghana</p>
          <h1
            className="text-display text-[44px] sm:text-6xl md:text-8xl lg:text-9xl max-w-[14ch] animate-fade-up"
            style={{ animationDelay: "150ms" }}
          >
            Visual stories that capture <span className="italic text-accent">culture</span>, identity, and impact.
          </h1>

          <div
            className="mt-10 flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: "350ms" }}
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 bg-foreground text-background px-6 py-4 hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <span className="font-sans text-sm tracking-wide">Watch our work</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 border border-foreground/40 px-6 py-4 hover:border-accent hover:text-accent transition-colors"
            >
              <span className="font-sans text-sm tracking-wide">Get in touch</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-6 right-6 flex items-center gap-3">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              aria-label={`Show slide ${i + 1}`}
              className={`h-px transition-all duration-500 ${
                i === slide ? "w-12 bg-accent" : "w-6 bg-foreground/30 hover:bg-foreground/60"
              }`}
            />
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="container-wide py-24 md:py-40 grid grid-cols-1 md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-4">
          <p className="eyebrow">About the studio</p>
        </Reveal>
        <Reveal className="md:col-span-8" delay={120}>
          <p className="text-display text-3xl md:text-5xl lg:text-6xl leading-[1.05]">
            We are a Ghanaian film studio making documentaries and visual work about the people, places, and rhythms that shape who we are. We listen first, film second, and edit for honesty.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-3 mt-12 text-accent hover:text-accent-glow transition-colors"
          >
            <span className="font-sans text-sm tracking-wide">Read our story</span>
            <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </section>

      {/* FEATURED WORK */}
      <section className="container-wide py-12 md:py-20">
        <div className="flex items-end justify-between mb-12 md:mb-20">
          <Reveal>
            <p className="eyebrow mb-4">Selected work</p>
            <h2 className="text-display text-4xl md:text-6xl">Recent films</h2>
          </Reveal>
          <Reveal delay={150}>
            <Link
              to="/projects"
              className="font-sans text-sm tracking-wide hover:text-accent transition-colors hidden md:inline-flex items-center gap-2"
            >
              All projects <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
          {featured.map((p, i) => (
            <Reveal
              key={p.slug}
              delay={i * 120}
              className={
                i === 0
                  ? "md:col-span-7"
                  : i === 1
                  ? "md:col-span-5 md:mt-32"
                  : "md:col-span-7 md:col-start-4"
              }
            >
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES SNAPSHOT */}
      <section className="container-wide py-24 md:py-40 border-t border-border/60 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <Reveal className="md:col-span-4">
            <p className="eyebrow mb-6">What we do</p>
            <h2 className="text-display text-4xl md:text-6xl">Capabilities</h2>
            <Link
              to="/services"
              className="inline-flex items-center gap-3 mt-10 text-accent hover:text-accent-glow transition-colors"
            >
              <span className="font-sans text-sm tracking-wide">All services</span>
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
          <div className="md:col-span-8">
            <ul className="divide-y divide-border/60 border-y border-border/60">
              {services.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 80}>
                  <Link
                    to="/services"
                    className="flex items-baseline justify-between py-7 group"
                  >
                    <span className="flex items-baseline gap-6">
                      <span className="font-sans text-xs text-muted-foreground">{s.n}</span>
                      <span className="font-serif text-3xl md:text-5xl group-hover:text-accent transition-colors">
                        {s.name}
                      </span>
                    </span>
                    <span className="text-accent opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
};

export default Index;
