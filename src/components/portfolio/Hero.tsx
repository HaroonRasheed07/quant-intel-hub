import { motion } from "motion/react";
import { ArrowUpRight, Github, Mail, Activity } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, YAxis, Tooltip } from "recharts";

const data = Array.from({ length: 60 }, (_, i) => ({
  t: i,
  v: 100 + Math.sin(i / 6) * 8 + Math.cos(i / 3) * 4 + i * 0.7 + (Math.random() * 3),
}));

export function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-radial)" }}
      />

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-mono text-muted-foreground"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-bull pulse-dot" />
            LIVE · Open to AI / Quant / ML roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight"
          >
            Haroon Rasheed
            <span className="block mt-2 text-2xl md:text-3xl lg:text-4xl font-normal text-muted-foreground">
              AI &amp; <span className="text-gradient font-medium">Quant Systems</span> Engineer
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            Building AI-powered financial intelligence and market analytics systems —
            from real-time data pipelines to LSTM forecasting engines and institutional-grade
            trading dashboards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#flagship"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition shadow-[var(--shadow-glow)]"
            >
              View Live Projects <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/HaroonRasheed07"
              target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md glass hover:bg-surface-elevated transition"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border hover:border-primary/60 transition"
            >
              <Mail className="w-4 h-4" /> Contact
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 grid grid-cols-3 gap-4 max-w-md"
          >
            {[
              { k: "Models shipped", v: "20+" },
              { k: "Data points/day", v: "5M+" },
              { k: "Avg signal acc.", v: "73%" },
            ].map((s) => (
              <div key={s.k} className="glass rounded-lg p-3">
                <div className="text-xl font-mono text-primary">{s.v}</div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground mt-1">
                  {s.k}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Terminal card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-strong rounded-xl p-5 shadow-[var(--shadow-elevated)]"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <Activity className="w-3.5 h-3.5 text-bull" />
              QUANT.PORTFOLIO · LIVE
            </div>
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-bear/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-primary/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-bull/70" />
            </div>
          </div>

          <div className="flex items-baseline justify-between mb-2">
            <div>
              <div className="text-xs font-mono text-muted-foreground">NAV · USD</div>
              <div className="text-3xl font-semibold font-mono">$142,318.04</div>
            </div>
            <div className="text-right">
              <div className="text-bull font-mono">+ $2,418.22</div>
              <div className="text-xs text-bull font-mono">+1.73% · 24H</div>
            </div>
          </div>

          <div className="h-44 -mx-2 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--bull)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--bull)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <YAxis hide domain={["dataMin - 5", "dataMax + 5"]} />
                <Tooltip
                  contentStyle={{
                    background: "var(--surface-elevated)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                  }}
                  labelStyle={{ color: "var(--muted-foreground)" }}
                />
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke="var(--bull)"
                  strokeWidth={2}
                  fill="url(#g1)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-4 gap-2 mt-3 font-mono text-[11px]">
            {[
              ["RSI", "62.4", "neutral"],
              ["MACD", "+1.82", "bull"],
              ["SMA50", "↑", "bull"],
              ["SIG", "BUY", "bull"],
            ].map(([k, v, t]) => (
              <div key={k} className="rounded-md bg-surface px-2 py-1.5 border border-border">
                <div className="text-muted-foreground">{k}</div>
                <div className={t === "bull" ? "text-bull" : t === "bear" ? "text-bear" : "text-primary"}>
                  {v}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
