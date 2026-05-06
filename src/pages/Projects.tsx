import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBand } from "@/components/CtaBand";
import { projects } from "@/data/projects";

const Projects = () => {
  return (
    <SiteLayout>
      <section className="container-wide pt-32 md:pt-44 pb-12 md:pb-20">
        <Reveal>
          <p className="eyebrow mb-6">Projects · 2022 — 2024</p>
          <h1 className="text-display text-5xl md:text-8xl lg:text-9xl max-w-[14ch]">
            A small archive of <span className="italic text-accent">stories</span> we've been trusted with.
          </h1>
        </Reveal>
      </section>

      <section className="container-wide pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
          {projects.map((p, i) => {
            const span =
              p.size === "lg"
                ? "md:col-span-7"
                : p.size === "sm"
                ? "md:col-span-4"
                : "md:col-span-5";
            const offset =
              i % 4 === 1 ? "md:mt-24" : i % 4 === 2 ? "md:mt-12" : "";
            return (
              <Reveal key={p.slug} delay={(i % 3) * 100} className={`${span} ${offset}`}>
                <ProjectCard project={p} index={i} />
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
};

export default Projects;
