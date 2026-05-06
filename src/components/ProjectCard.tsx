import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

type Props = { project: Project; index?: number; className?: string };

export const ProjectCard = ({ project, index, className = "" }: Props) => {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`group block hover-image ${className}`}
    >
      <div className="relative overflow-hidden bg-surface aspect-[4/5]">
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-70" />
        {typeof index === "number" && (
          <div className="absolute top-4 left-4 font-sans text-xs text-foreground/70">
            {String(index + 1).padStart(2, "0")}
          </div>
        )}
        <div className="absolute bottom-4 right-4 font-sans text-xs text-foreground/70">
          {project.year}
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-2xl md:text-3xl tracking-tight group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <span className="eyebrow shrink-0">{project.category}</span>
      </div>
    </Link>
  );
};
