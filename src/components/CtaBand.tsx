import { Link } from "react-router-dom";

export const CtaBand = () => {
  return (
    <section className="container-wide py-24 md:py-40">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
        <div className="md:col-span-8">
          <p className="eyebrow mb-6">Now booking · 2025 — 2026</p>
          <h2 className="text-display text-5xl md:text-7xl lg:text-8xl">
            Stories that <span className="italic text-accent">stay</span> with people.
          </h2>
        </div>
        <div className="md:col-span-4 flex flex-col gap-4">
          <Link
            to="/projects"
            className="group inline-flex items-center justify-between border border-border px-6 py-5 hover:border-accent transition-colors"
          >
            <span className="font-sans text-sm tracking-wide">Watch our work</span>
            <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            to="/contact"
            className="group inline-flex items-center justify-between bg-accent text-accent-foreground px-6 py-5 hover:bg-accent-glow transition-colors"
          >
            <span className="font-sans text-sm tracking-wide">Get in touch</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
      <div className="accent-line h-px w-full mt-16 opacity-60" />
    </section>
  );
};
