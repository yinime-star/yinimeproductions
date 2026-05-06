import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import documentaryImg from "@/assets/service-documentary.jpg";
import eventImg from "@/assets/service-event.jpg";

const services = [
  {
    n: "01",
    name: "Documentary Filmmaking",
    body: "Long-form and short-form documentary, from initial research and field production to final colour and sound. We specialise in cultural, social, and human-interest subjects, working closely with subjects over weeks and months rather than days.",
    image: documentaryImg,
    bullets: ["Feature documentary", "Short docs", "Series", "Investigative"],
  },
  {
    n: "02",
    name: "Video Production",
    body: "End-to-end production for brands, NGOs, and cultural institutions. Concept, script, direction, crew, and post — delivered as a single, coordinated team built around your story.",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=80",
    bullets: ["Brand films", "Campaign content", "Mini-docs", "Social cutdowns"],
  },
  {
    n: "03",
    name: "Event Coverage",
    body: "Cinematic event films for festivals, conferences, weddings, and cultural moments — covered with the same eye for composition and story as our documentary work.",
    image: eventImg,
    bullets: ["Festivals", "Conferences", "Cultural events", "Recap films"],
  },
  {
    n: "04",
    name: "Creative Direction",
    body: "Concept development, art direction, and visual identity for campaigns and series. We help shape the world a project lives in — before a single frame is shot.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1600&q=80",
    bullets: ["Concept", "Art direction", "Visual identity", "Story development"],
  },
];

const Services = () => {
  return (
    <SiteLayout>
      <section className="container-wide pt-32 md:pt-44 pb-12 md:pb-20">
        <Reveal>
          <p className="eyebrow mb-6">Services</p>
          <h1 className="text-display text-5xl md:text-8xl lg:text-9xl max-w-[14ch]">
            Story, end to <span className="italic text-accent">end</span>.
          </h1>
        </Reveal>
      </section>

      <section className="container-wide pb-24">
        {services.map((s, i) => {
          const reverse = i % 2 === 1;
          return (
            <div
              key={s.n}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center py-16 md:py-24 border-t border-border/60"
            >
              <Reveal className={`md:col-span-6 ${reverse ? "md:order-2" : ""}`}>
                <div className="overflow-hidden hover-image bg-surface aspect-[4/3]">
                  <img src={s.image} alt={s.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={120} className="md:col-span-5 md:col-start-8">
                <p className="eyebrow mb-4">{s.n}</p>
                <h2 className="text-display text-4xl md:text-6xl mb-6">{s.name}</h2>
                <p className="font-sans text-base text-muted-foreground leading-relaxed mb-8 max-w-xl">
                  {s.body}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className="font-sans text-xs uppercase tracking-[0.18em] border border-border px-3 py-2 text-muted-foreground"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          );
        })}
      </section>

      <CtaBand />
    </SiteLayout>
  );
};

export default Services;
