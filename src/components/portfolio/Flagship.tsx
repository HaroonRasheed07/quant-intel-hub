import { motion } from "motion/react";
import { Section } from "./Section";
import {
  LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine,
} from "recharts";
import { TrendingUp, Cpu, GitBranch, Radio, Database, Brain } from "lucide-react";

const candles = Array.from({ length: 40 }, (_, i) => {
  const base = 180 + Math.sin(i / 4) * 8 + i * 0.4;
  const noise = (Math.random() - 0.5) * 4;
  return {
    t: `D${i}`,
    price: +(base + noise).toFixed(2),
    forecast: +(base + noise + Math.sin(i / 3) * 2 + (i > 30 ? (i - 30) * 0.6 : 0)).toFixed(2),
  };
});

const sentiment = Array.from({ length: 14 }, (_, i) => ({
  d: `T${i + 1}`,
  pos: Math.round(40 + Math.random() * 30),
  neg: -Math.round(15 + Math.random() * 25),
}));

const pipeline = [
  { i: Radio, t: "Market Data", d: "WebSocket feeds · REST APIs" },
  { i: Database, t: "Processing", d: "Pandas · Kafka · Postgres" },
  { i: Brain, t: "AI Models", d: "LSTM · NLP · Sentiment" },
  { i: Cpu, t: "Quant Engine", d: "Indicators · Strategy" },
  { i: GitBranch, t: "Signal System", d: "Buy / Hold / Sell" },
  { i: TrendingUp, t: "Dashboard UI", d: "Next.js · Real-time" },
];

export function Flagship() {
  return (
    <Section
      id="flagship"
      eyebrow="flagship / 02"
      title="Financial Trading Intelligence Platform"
      kicker="A production-grade financial intelligence system delivering real-time analytics, AI forecasting, sentiment-driven signals and quantitative decision support — designed for institutional workflows."
    >
      {/* Dashboard mock */}
      <div className="glass-strong rounded-2xl p-6 shadow-[var(--shadow-elevated)] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 font-mono text-xs">
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">SYMBOL</span>
            <span className="text-foreground text-base">NVDA</span>
            <span className="text-bull">+3.08%</span>
            <span className="text-muted-foreground">· 1D · LSTM v4.2</span>
          </div>
          <div className="flex items-center gap-2 text-bull">
            <span className="w-1.5 h-1.5 rounded-full bg-bull pulse-dot" />
            STREAMING
          </div>
        </div>

        <div className="grid lg:grid-cols-[2fr_1fr] gap-6">
          <div className="h-72 -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={candles}>
                <CartesianGrid stroke="var(--grid)" strokeDasharray="2 4" />
                <XAxis dataKey="t" stroke="var(--muted-foreground)" tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }} />
                <YAxis stroke="var(--muted-foreground)" tick={{ fontSize: 10, fontFamily: "var(--font-mono)" }} domain={["dataMin - 4", "dataMax + 4"]} />
                <Tooltip
                  contentStyle={{ background: "var(--surface-elevated)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 11, fontFamily: "var(--font-mono)" }}
                />
                <ReferenceLine x="D30" stroke="var(--primary)" strokeDasharray="4 4" label={{ value: "forecast →", fill: "var(--primary)", fontSize: 10, position: "insideTopRight" }} />
                <Line type="monotone" dataKey="price" stroke="var(--neutral)" strokeWidth={2} dot={false} name="Price" />
                <Line type="monotone" dataKey="forecast" stroke="var(--primary)" strokeWidth={2} strokeDasharray="3 3" dot={false} name="AI Forecast" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            <div className="rounded-lg bg-surface border border-border p-4">
              <div className="text-xs font-mono text-muted-foreground mb-2">SIGNAL ENGINE</div>
              <div className="flex items-baseline justify-between">
                <div className="text-2xl font-semibold text-bull">BUY</div>
                <div className="font-mono text-xs text-muted-foreground">conf · 0.82</div>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-border overflow-hidden">
                <div className="h-full bg-bull" style={{ width: "82%" }} />
              </div>
            </div>

            <div className="rounded-lg bg-surface border border-border p-4">
              <div className="text-xs font-mono text-muted-foreground mb-3">SENTIMENT · 14D</div>
              <div className="h-24 -mx-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sentiment} stackOffset="sign">
                    <ReferenceLine y={0} stroke="var(--border)" />
                    <Bar dataKey="pos" fill="var(--bull)" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="neg" fill="var(--bear)" radius={[0, 0, 2, 2]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              {[
                ["RSI", "62.4", "text-primary"],
                ["MACD", "+1.82", "text-bull"],
                ["SMA50", "↗ 178.2", "text-bull"],
                ["EMA20", "↗ 181.9", "text-bull"],
              ].map(([k, v, c]) => (
                <div key={k} className="rounded-md bg-surface border border-border p-2.5">
                  <div className="text-muted-foreground">{k}</div>
                  <div className={c}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Architecture pipeline */}
      <div className="mt-10">
        <div className="font-mono text-xs text-muted-foreground mb-4 uppercase tracking-wider">
          system architecture
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-3 relative">
          {pipeline.map((p, i) => (
            <motion.div
              key={p.t}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="glass rounded-lg p-4 relative"
            >
              <div className="flex items-center justify-between mb-3">
                <p.i className="w-4 h-4 text-primary" />
                <span className="font-mono text-[10px] text-muted-foreground">0{i + 1}</span>
              </div>
              <div className="text-sm font-medium">{p.t}</div>
              <div className="text-[11px] text-muted-foreground mt-1 font-mono">{p.d}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {["Python", "TensorFlow", "FastAPI", "Next.js", "Pandas", "Plotly", "Postgres", "Kafka"].map((t) => (
          <span key={t} className="px-3 py-1 rounded-full glass font-mono text-xs text-muted-foreground">
            {t}
          </span>
        ))}
      </div>
    </Section>
  );
}
