import { Link, useParams, Navigate } from "react-router-dom";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { getProject, getNextProject } from "@/data/projects";

const ProjectDetail = () => {
  const { slug = "" } = useParams();
  const project = getProject(slug);
  if (!project) return <Navigate to="/projects" replace />;
  const next = getNextProject(slug);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative h-[85svh] w-full overflow-hidden">
        <img
          src={project.hero}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative h-full container-wide flex flex-col justify-end pb-16 md:pb-20">
          <p className="eyebrow mb-6 animate-fade-up">
            {project.category} · {project.year}
          </p>
          <h1
            className="text-display text-5xl md:text-8xl lg:text-9xl max-w-[16ch] animate-fade-up"
            style={{ animationDelay: "150ms" }}
          >
            {project.title}
          </h1>
        </div>
      </section>

      {/* Synopsis + meta */}
      <section className="container-wide py-24 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-7">
          <p className="text-display text-3xl md:text-5xl leading-[1.1] mb-10">
            {project.synopsis}
          </p>
          <div className="space-y-6 max-w-2xl font-sans text-base text-muted-foreground leading-relaxed">
            {project.longSynopsis.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal className="md:col-span-4 md:col-start-9" delay={120}>
          <dl className="divide-y divide-border/60 border-y border-border/60 font-sans text-sm">
            {[
              ["Director", project.director],
              ["Role", project.role],
              ["Year", project.year],
              ["Runtime", project.runtime ?? "—"],
              ["Location", project.location],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-4 gap-6">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Stills */}
      <section className="container-wide pb-24">
        <Reveal>
          <p className="eyebrow mb-8">Stills</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {project.stills.map((src, i) => (
            <Reveal
              key={src}
              delay={i * 80}
              className={i % 3 === 0 ? "md:col-span-2" : ""}
            >
              <div className="overflow-hidden hover-image bg-surface">
                <img
                  src={src}
                  alt={`${project.title} still ${i + 1}`}
                  loading="lazy"
                  className={`w-full object-cover ${
                    i % 3 === 0 ? "aspect-[21/9]" : "aspect-[4/3]"
                  }`}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Credits */}
      <section className="container-wide py-16 border-t border-border/60">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">Credits</p>
          </Reveal>
          <ul className="md:col-span-8 divide-y divide-border/60 border-y border-border/60">
            {project.credits.map((c, i) => (
              <Reveal as="li" key={c.role + i} delay={i * 60} className="flex justify-between py-4 font-sans text-sm">
                <span className="text-muted-foreground">{c.role}</span>
                <span>{c.name}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Next */}
      <section className="container-wide py-32">
        <Link to={`/projects/${next.slug}`} className="group block">
          <p className="eyebrow mb-4">Next project</p>
          <h2 className="text-display text-5xl md:text-8xl group-hover:text-accent transition-colors">
            {next.title} <span className="text-accent">→</span>
          </h2>
        </Link>
      </section>
    </SiteLayout>
  );
};

export default ProjectDetail;
