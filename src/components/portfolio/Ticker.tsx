const items = [
  { s: "AAPL", p: "218.42", c: "+1.24%", up: true },
  { s: "NVDA", p: "892.13", c: "+3.08%", up: true },
  { s: "TSLA", p: "248.91", c: "-0.82%", up: false },
  { s: "BTC",  p: "67,420", c: "+2.41%", up: true },
  { s: "ETH",  p: "3,512",  c: "+1.92%", up: true },
  { s: "SPY",  p: "543.20", c: "+0.46%", up: true },
  { s: "QQQ",  p: "468.10", c: "+0.91%", up: true },
  { s: "MSFT", p: "421.55", c: "-0.18%", up: false },
  { s: "GOOG", p: "172.30", c: "+0.65%", up: true },
  { s: "META", p: "498.77", c: "+1.10%", up: true },
  { s: "AMZN", p: "186.42", c: "-0.34%", up: false },
  { s: "AMD",  p: "162.08", c: "+2.20%", up: true },
];

export function Ticker() {
  const loop = [...items, ...items];
  return (
    <div className="border-y border-border bg-surface/60 overflow-hidden">
      <div className="ticker-track flex gap-8 py-2 whitespace-nowrap font-mono text-xs">
        {loop.map((i, idx) => (
          <span key={idx} className="flex items-center gap-2">
            <span className="text-muted-foreground">{i.s}</span>
            <span className="text-foreground">{i.p}</span>
            <span className={i.up ? "text-bull" : "text-bear"}>{i.c}</span>
            <span className="text-border">|</span>
          </span>
        ))}
      </div>
    </div>
  );
}
