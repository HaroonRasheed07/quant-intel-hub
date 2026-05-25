import { Section } from "./Section";
import { motion } from "motion/react";

const flows = [
  {
    title: "Trading System Pipeline",
    nodes: ["Exchange Feed", "Ingest Layer", "Feature Store", "Strategy", "OMS / Signals", "Dashboard"],
  },
  {
    title: "AI Prediction Flow",
    nodes: ["Historical OHLCV", "Feature Eng.", "LSTM Model", "Backtest", "Confidence Score", "Signal Out"],
  },
  {
    title: "Data Ingestion System",
    nodes: ["WebSocket APIs", "Validator", "Kafka Topic", "Normalizer", "Postgres / TSDB", "Cache → UI"],
  },
];

export function Architecture() {
  return (
    <Section
      id="architecture"
      eyebrow="architecture / 04"
      title="How the systems are wired."
      kicker="Three core pipelines that power the platforms — built for throughput, observability and clean separation between research and production."
    >
      <div className="space-y-6">
        {flows.map((f, fi) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: fi * 0.08 }}
            className="glass rounded-xl p-6"
          >
            <div className="font-mono text-xs text-primary mb-5 uppercase tracking-widest">
              {f.title}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {f.nodes.map((n, i) => (
                <div key={n} className="flex items-center gap-2">
                  <div className="px-3.5 py-2 rounded-md bg-surface border border-border font-mono text-xs">
                    {n}
                  </div>
                  {i < f.nodes.length - 1 && (
                    <span className="text-primary/60 font-mono">→</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
