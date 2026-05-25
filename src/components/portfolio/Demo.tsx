import { Section } from "./Section";
import { motion } from "motion/react";
import { Play } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, BarChart, Bar, LineChart, Line } from "recharts";

const a = Array.from({ length: 30 }, (_, i) => ({ v: 50 + Math.sin(i / 3) * 10 + i }));
const b = Array.from({ length: 20 }, (_, i) => ({ v: Math.round(40 + Math.random() * 50) }));
const c = Array.from({ length: 30 }, (_, i) => ({ v: 70 + Math.cos(i / 4) * 8 - i * 0.4 }));

const demos = [
  { t: "Forecast Overlay", c: "Predicted price band vs realized close on NVDA · 30D backtest window.", chart: "line" },
  { t: "Sentiment Heat", c: "14-day rolling sentiment from 10K+ financial news articles per day.", chart: "bar" },
  { t: "Signal Confidence", c: "Live confidence score from the quant engine across 6 monitored assets.", chart: "area" },
];

function Mini({ kind }: { kind: string }) {
  if (kind === "line") return (
    <ResponsiveContainer><LineChart data={a}><Line type="monotone" dataKey="v" stroke="var(--primary)" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer>
  );
  if (kind === "bar") return (
    <ResponsiveContainer><BarChart data={b}><Bar dataKey="v" fill="var(--neutral)" radius={[2,2,0,0]} /></BarChart></ResponsiveContainer>
  );
  return (
    <ResponsiveContainer><AreaChart data={c}><defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--bull)" stopOpacity={0.5} /><stop offset="100%" stopColor="var(--bull)" stopOpacity={0} /></linearGradient></defs><Area type="monotone" dataKey="v" stroke="var(--bull)" fill="url(#dg)" strokeWidth={2} /></AreaChart></ResponsiveContainer>
  );
}

export function Demo() {
  return (
    <Section
      id="demo"
      eyebrow="demos / 06"
      title="Live previews from the platforms."
      kicker="Snapshots from production dashboards — forecasting overlays, sentiment heat and live signal confidence."
    >
      <div className="grid md:grid-cols-3 gap-4">
        {demos.map((d, i) => (
          <motion.a
            key={d.t}
            href="https://github.com/HaroonRasheed07"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="glass rounded-xl overflow-hidden group cursor-pointer block"
          >
            <div className="h-48 bg-surface relative">
              <Mini kind={d.chart} />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition bg-background/40 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  <Play className="w-5 h-5 ml-0.5" />
                </div>
              </div>
            </div>
            <div className="p-5">
              <div className="font-medium">{d.t}</div>
              <div className="text-sm text-muted-foreground mt-1.5">{d.c}</div>
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
