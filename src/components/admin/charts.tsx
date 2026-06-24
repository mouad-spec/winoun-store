import { revenueByMonth, trafficSources } from '@/lib/data/admin';

export function RevenueChart() {
  const max = Math.max(...revenueByMonth.map((d) => d.revenue));
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg">Revenue</h3>
          <p className="text-xs text-muted-foreground">Last 6 months</p>
        </div>
        <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">+16.4%</span>
      </div>
      <div className="mt-8 flex h-48 items-end justify-between gap-3">
        {revenueByMonth.map((d) => (
          <div key={d.month} className="group flex flex-1 flex-col items-center gap-2">
            <div className="relative flex w-full justify-center">
              <div
                className="w-full max-w-[2.5rem] rounded-t-md bg-gold-sheen transition-all duration-500 group-hover:opacity-90"
                style={{ height: `${(d.revenue / max) * 160}px` }}
              />
              <span className="absolute -top-6 text-[0.65rem] font-medium opacity-0 transition-opacity group-hover:opacity-100">
                ${(d.revenue / 1000).toFixed(0)}k
              </span>
            </div>
            <span className="text-xs text-muted-foreground">{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrafficDonut() {
  const total = trafficSources.reduce((s, t) => s + t.value, 0);
  let offset = 0;
  const radius = 56;
  const circ = 2 * Math.PI * radius;

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="font-display text-lg">Traffic Sources</h3>
      <p className="text-xs text-muted-foreground">Where visitors come from</p>
      <div className="mt-6 flex items-center gap-6">
        <svg viewBox="0 0 140 140" className="h-36 w-36 -rotate-90">
          {trafficSources.map((t) => {
            const len = (t.value / total) * circ;
            const seg = (
              <circle
                key={t.source}
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke={t.color}
                strokeWidth="16"
                strokeDasharray={`${len} ${circ - len}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return seg;
          })}
        </svg>
        <ul className="flex-1 space-y-2">
          {trafficSources.map((t) => (
            <li key={t.source} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: t.color }} />
                <span className="text-muted-foreground">{t.source}</span>
              </span>
              <span className="font-medium">{t.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
