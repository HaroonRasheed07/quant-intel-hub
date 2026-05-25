import { motion } from "motion/react";
import { Section } from "./Section";
import { ArrowUpRight, Brain, Newspaper, BarChart3 } from "lucide-react";

const projects = [
  {
    icon: Brain,
    tag: "AI / FORECASTING",
    title: "AI Market Forecasting & Signal Engine",
    desc: "LSTM-based price forecasting fused with sentiment overlays and a rules-based strategy layer that emits Buy/Hold/Sell signals with confidence scoring.",
    stack: ["TensorFlow", "LSTM", "FastAPI", "Pandas"],
    metrics: [["Acc.", "73%"], ["Symbols", "120+"], ["Horizon", "1–5D"]],
  },
  {
    icon: Newspaper,
    tag: "NLP / INTELLIGENCE",
    title: "Real-Time Financial Sentiment System",
    desc: "News scraping pipeline + transformer-based NLP scoring market sentiment per ticker, with downstream market-impact attribution.",
    stack: ["HuggingFace", "spaCy", "Airflow", "Postgres"],
    metrics: [["Sources", "40+"], ["Articles/day", "10K"], ["Latency", "<3s"]],
  },
  {
    icon: BarChart3,
    tag: "ANALYTICS / DASHBOARD",
    title: "Multi-Market Analytics Dashboard",
    desc: "Cross-asset comparison platform — equities, crypto and macro — with Google Trends integration and forecasting overlays for retail and prosumer traders.",
    stack: ["Next.js", "Plotly", "Tailwind", "Redis"],
    metrics: [["Markets", "6"], ["Charts", "30+"], ["DAU", "2K"]],
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="projects / 03"
      title="Selected work."
      kicker="A focused set of systems shipped across forecasting, NLP intelligence and analytics surfaces."
    >
      <div className="grid lg:grid-cols-3 gap-5">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass rounded-xl p-6 flex flex-col hover:border-primary/50 hover:bg-surface-elevated/50 transition group"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <p.icon className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
            </div>
            <div className="font-mono text-[10px] tracking-widest text-primary mb-2">{p.tag}</div>
            <h3 className="text-xl font-semibold leading-snug">{p.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.desc}</p>

            <div className="mt-5 grid grid-cols-3 gap-2 font-mono text-xs">
              {p.metrics.map(([k, v]) => (
                <div key={k} className="rounded-md bg-surface border border-border p-2">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{k}</div>
                  <div className="text-foreground">{v}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="px-2 py-0.5 rounded text-[10px] font-mono bg-surface border border-border text-muted-foreground">
                  {s}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
