import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";

const About = () => {
  return (
    <SiteLayout>
      <section className="container-wide pt-32 md:pt-44 pb-12 md:pb-20">
        <Reveal>
          <p className="eyebrow mb-6">About</p>
          <h1 className="text-display text-5xl md:text-8xl lg:text-9xl max-w-[14ch]">
            Made in <span className="italic text-accent">Ghana</span>. Felt everywhere.
          </h1>
        </Reveal>
      </section>

      <section className="container-wide py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-7 md:col-start-3">
          <p className="text-display text-3xl md:text-5xl leading-[1.1] mb-10">
            Yinime Productions is a film studio based in Tamale. We make documentaries, brand films, and visual work that pay attention to culture, identity, and the slow forces that shape a place.
          </p>
          <div className="space-y-6 font-sans text-base text-muted-foreground leading-relaxed max-w-2xl">
            <p>
              The studio was founded with a simple belief: that the most enduring stories are the ones told closest to the ground. Our work begins with listening — to people, to places, to the silences in between — and ends in images that hold up.
            </p>
            <p>
              From documentary features to short brand films and cultural series, our films have travelled from Accra to Cape Coast, from Kumasi to the Volta region — and beyond, to audiences who recognise themselves in stories they've never been told before.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="container-wide py-24 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-px bg-border/60">
        <Reveal className="bg-background p-10 md:p-16">
          <p className="eyebrow mb-6">Mission</p>
          <p className="text-display text-3xl md:text-4xl leading-[1.15]">
            To make films that take their subjects seriously — and that trust audiences to do the same.
          </p>
        </Reveal>
        <Reveal className="bg-background p-10 md:p-16" delay={120}>
          <p className="eyebrow mb-6">Vision</p>
          <p className="text-display text-3xl md:text-4xl leading-[1.15]">
            A new wave of Ghanaian storytelling — confident, careful, and built to last.
          </p>
        </Reveal>
      </section>

      <section className="container-wide py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <Reveal className="md:col-span-4">
            <p className="eyebrow mb-6">Principles</p>
          </Reveal>
          <ul className="md:col-span-8 divide-y divide-border/60 border-y border-border/60">
            {[
              ["Listen first", "We spend more time in conversation than behind a camera."],
              ["Honour the subject", "Our work begins and ends with the people in the frame."],
              ["Edit for honesty", "We cut for truth, not for tempo."],
              ["Make it last", "Films that hold up at the second, fifth, tenth viewing."],
            ].map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 80} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6">
                <span className="md:col-span-4 font-serif text-2xl md:text-3xl">{title}</span>
                <span className="md:col-span-8 font-sans text-base text-muted-foreground leading-relaxed max-w-xl">{body}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
};

export default About;
