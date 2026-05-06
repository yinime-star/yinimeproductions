import { Link } from "react-router-dom";
import { Instagram, Youtube, Mail } from "lucide-react";

export const SiteFooter = () => {
  return (
    <footer className="border-t border-border/60 mt-24 md:mt-40">
      <div className="container-wide py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-6">
          <p className="eyebrow mb-6">Yinime Productions</p>
          <h2 className="text-display text-4xl md:text-6xl max-w-xl">
            Have a story worth telling? <span className="italic text-muted-foreground">Let's talk.</span>
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 mt-8 text-accent hover:text-accent-glow transition-colors"
          >
            <span className="font-sans text-sm tracking-wide">Get in touch</span>
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-4">Studio</p>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed">
            Tamale, Ghana<br />
            By appointment
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2 font-sans text-sm">
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            </li>
            <li>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Youtube className="w-4 h-4" /> YouTube
              </a>
            </li>
            <li>
              <a href="mailto:shooting@yinimeproductions.com" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="w-4 h-4" /> shooting@yinimeproductions.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container-wide py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-muted-foreground font-sans">
          <p>© {new Date().getFullYear()} Yinime Productions. All rights reserved.</p>
          <p className="flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-accent" />
            Crafted in Tamale
          </p>
        </div>
      </div>
    </footer>
  );
};
