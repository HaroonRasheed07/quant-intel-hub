import { motion } from "motion/react";
import { Brain, LineChart, Layers, Zap, Briefcase } from "lucide-react";
import { Section } from "./Section";

const pillars = [
  { i: Brain, t: "AI & Machine Learning", d: "LSTM forecasting, NLP sentiment models, time-series deep learning with TensorFlow & PyTorch." },
  { i: LineChart, t: "Quantitative Finance", d: "Technical indicators, signal engines, Monte Carlo simulations and strategy backtesting." },
  { i: Layers, t: "Full-Stack Engineering", d: "Production systems with FastAPI, Next.js, Postgres and event-driven architectures." },
  { i: Zap, t: "Real-Time Analytics", d: "Streaming market data pipelines, low-latency dashboards and signal distribution." },
  { i: Briefcase, t: "Client Delivery", d: "Freelance & contract delivery of financial intelligence platforms end-to-end." },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="about / 01"
      title="Engineer at the intersection of AI and capital markets."
      kicker="I design and ship financial intelligence systems — research models, productionized APIs, and the trader-facing dashboards that sit on top of them."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pillars.map((p, idx) => (
          <motion.div
            key={p.t}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="glass rounded-xl p-6 hover:border-primary/40 hover:bg-surface-elevated/60 transition group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary/20 transition">
              <p.i className="w-5 h-5" />
            </div>
            <div className="font-medium">{p.t}</div>
            <div className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.d}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
