import { Section } from "./Section";
import { motion } from "motion/react";
import { Github, Star, GitFork } from "lucide-react";

const repos = [
  { n: "trading-intel-platform", d: "AI-powered trading intelligence — forecasting, signals, dashboard.", s: 142, f: 28, lang: "Python" },
  { n: "lstm-forecast-engine", d: "LSTM market forecasting engine with strategy backtests.", s: 96, f: 19, lang: "Python" },
  { n: "fin-sentiment-nlp", d: "Real-time financial news sentiment pipeline.", s: 71, f: 12, lang: "Python" },
  { n: "multi-market-dashboard", d: "Cross-asset analytics dashboard built with Next.js.", s: 58, f: 9, lang: "TypeScript" },
];

// 52 weeks × 7 days contribution grid (deterministic)
const grid = Array.from({ length: 52 * 7 }, (_, i) => {
  const x = (Math.sin(i * 0.7) + Math.cos(i * 0.3) + 2) / 4;
  return Math.floor(x * 4); // 0..3
});

const levels = [
  "bg-surface",
  "bg-primary/25",
  "bg-primary/55",
  "bg-primary",
];

export function GithubSection() {
  return (
    <Section
      id="github"
      eyebrow="code / 07"
      title="Open source & GitHub."
      kicker="Pinned repositories and a year of commits across financial AI tooling and quant systems."
    >
      <div className="grid lg:grid-cols-[1fr_1.1fr] gap-5">
        <div className="grid sm:grid-cols-2 gap-3">
          {repos.map((r, i) => (
            <motion.a
              key={r.n}
              href="https://github.com/HaroonRasheed07"
              target="_blank" rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass rounded-lg p-4 hover:border-primary/50 transition block"
            >
              <div className="flex items-center gap-2 text-sm">
                <Github className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="font-mono text-primary">{r.n}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{r.d}</p>
              <div className="mt-4 flex items-center gap-4 text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" /> {r.lang}</span>
                <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {r.s}</span>
                <span className="flex items-center gap-1"><GitFork className="w-3 h-3" /> {r.f}</span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="font-mono text-xs uppercase tracking-widest text-primary">contributions · 12mo</div>
            <div className="font-mono text-xs text-muted-foreground">1,284 commits</div>
          </div>
          <div className="grid grid-flow-col grid-rows-7 gap-[3px]">
            {grid.map((v, i) => (
              <div key={i} className={`w-2.5 h-2.5 rounded-[2px] ${levels[v]}`} />
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 justify-end font-mono text-[10px] text-muted-foreground">
            less {levels.map((c, i) => <span key={i} className={`w-2.5 h-2.5 rounded-[2px] ${c} inline-block`} />)} more
          </div>
        </div>
      </div>
    </Section>
  );
}
