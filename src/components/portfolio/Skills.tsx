import { motion } from "motion/react";
import { Section } from "./Section";

const groups = [
  { t: "AI / ML", items: ["TensorFlow", "PyTorch", "NLP", "LSTM", "Transformers", "Sentiment Analysis"] },
  { t: "Quant", items: ["Technical Indicators", "Market Forecasting", "Monte Carlo", "Backtesting", "Strategy Design"] },
  { t: "Backend", items: ["FastAPI", "Python", "Node.js", "REST APIs", "WebSockets"] },
  { t: "Frontend", items: ["Next.js", "React", "TailwindCSS", "Recharts", "Framer Motion"] },
  { t: "Data", items: ["Pandas", "NumPy", "SQL", "Postgres", "Kafka", "Redis"] },
  { t: "Infra", items: ["Docker", "Vercel", "GitHub Actions", "AWS", "Linux"] },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="stack / 05"
      title="Tools of the trade."
      kicker="A focused stack covering the full path from research notebook to production trading surface."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((g, gi) => (
          <motion.div
            key={g.t}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: gi * 0.05 }}
            className="glass rounded-xl p-5"
          >
            <div className="font-mono text-xs text-primary uppercase tracking-widest mb-4 flex items-center justify-between">
              {g.t}
              <span className="text-muted-foreground">0{gi + 1}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((i) => (
                <span key={i} className="px-2.5 py-1 rounded-md bg-surface border border-border text-xs">
                  {i}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
