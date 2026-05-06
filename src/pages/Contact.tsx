import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { Mail, MessageCircle, MapPin } from "lucide-react";

const EMAIL = "shooting@yinimeproductions.com";
const WHATSAPP = "233592281638";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", project: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New enquiry — ${form.project || "Project"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nProject: ${form.project}\n\n${form.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <SiteLayout>
      <section className="container-wide pt-32 md:pt-44 pb-12 md:pb-20">
        <Reveal>
          <p className="eyebrow mb-6">Contact</p>
          <h1 className="text-display text-5xl md:text-8xl lg:text-9xl max-w-[16ch]">
            Tell us about the <span className="italic text-accent">story</span> you want to tell.
          </h1>
        </Reveal>
      </section>

      <section className="container-wide pb-24 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Quick contact */}
        <Reveal className="md:col-span-5 space-y-4">
          <a
            href={`mailto:${EMAIL}`}
            className="group flex items-center justify-between border border-border px-6 py-6 hover:border-accent transition-colors"
          >
            <span className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-accent" />
              <span>
                <span className="block eyebrow mb-1">Email</span>
                <span className="font-serif text-2xl">{EMAIL}</span>
              </span>
            </span>
            <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between border border-border px-6 py-6 hover:border-accent transition-colors"
          >
            <span className="flex items-center gap-4">
              <MessageCircle className="w-5 h-5 text-accent" />
              <span>
                <span className="block eyebrow mb-1">WhatsApp</span>
                <span className="font-serif text-2xl">Message the studio</span>
              </span>
            </span>
            <span className="text-accent transition-transform group-hover:translate-x-1">→</span>
          </a>

          <div className="flex items-start gap-4 px-6 py-6 border border-border">
            <MapPin className="w-5 h-5 text-accent mt-1" />
            <div>
              <p className="eyebrow mb-1">Studio</p>
              <p className="font-serif text-2xl">Tamale, Ghana</p>
              <p className="font-sans text-sm text-muted-foreground mt-1">By appointment</p>
            </div>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={120} className="md:col-span-7">
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block">
                <span className="eyebrow block mb-2">Name</span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 font-sans text-base transition-colors"
                />
              </label>
              <label className="block">
                <span className="eyebrow block mb-2">Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 font-sans text-base transition-colors"
                />
              </label>
            </div>
            <label className="block">
              <span className="eyebrow block mb-2">Project type</span>
              <input
                value={form.project}
                onChange={(e) => setForm({ ...form, project: e.target.value })}
                placeholder="Documentary, brand film, event…"
                className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 font-sans text-base transition-colors placeholder:text-muted-foreground/60"
              />
            </label>
            <label className="block">
              <span className="eyebrow block mb-2">Tell us about it</span>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 font-sans text-base resize-none transition-colors"
              />
            </label>

            <button
              type="submit"
              className="group inline-flex items-center gap-3 bg-accent text-accent-foreground px-8 py-5 hover:bg-accent-glow transition-colors"
            >
              <span className="font-sans text-sm tracking-wide">Send enquiry</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
            <p className="text-xs font-sans text-muted-foreground">
              This will open your email app with the message ready to send.
            </p>
          </form>
        </Reveal>
      </section>
    </SiteLayout>
  );
};

export default Contact;
