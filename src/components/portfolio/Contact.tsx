import { Section } from "./Section";
import { Mail, Linkedin, Github, ArrowUpRight } from "lucide-react";

const links = [
  { i: Mail, l: "haroonchoudhary2322@gmail.com", h: "mailto:haroonchoudhary2322@gmail.com", k: "Email" },
  { i: Linkedin, l: "linkedin.com/in/haroon-rasheed-55022427a", h: "https://www.linkedin.com/in/haroon-rasheed-55022427a", k: "LinkedIn" },
  { i: Github, l: "github.com/HaroonRasheed07", h: "https://github.com/HaroonRasheed07", k: "GitHub" },
];

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="contact / 08"
      title="Open to AI, Quant & Data Engineering roles."
      kicker="Best for fintech, market-data, and AI-product teams shipping serious systems. Reply window usually under 24 hours."
    >
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-5">
        <div className="glass-strong rounded-2xl p-8 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-60"
            style={{ background: "var(--gradient-radial)" }}
          />
          <div className="relative">
            <div className="font-mono text-xs text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-bull pulse-dot" /> AVAILABLE · Q2 2026
            </div>
            <h3 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
              Let's build the next financial intelligence system together.
            </h3>
            <a
              href="mailto:haroonchoudhary2322@gmail.com"
              className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition shadow-[var(--shadow-glow)]"
            >
              Start a conversation <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="space-y-3">
          {links.map((l) => (
            <a
              key={l.k}
              href={l.h}
              target="_blank" rel="noreferrer"
              className="glass rounded-xl p-5 flex items-center gap-4 group hover:border-primary/50 transition"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <l.i className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{l.k}</div>
                <div className="text-sm truncate">{l.l}</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
            </a>
          ))}
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Haroon Rasheed · All systems operational</div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-bull pulse-dot" />
          LIVE · v1.0.0
        </div>
      </footer>
    </Section>
  );
}
