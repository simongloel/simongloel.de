// After 21st.dev "Rank Bars" by eugeneshilow, id 29452
type Item = { label: string; sub?: string; value: number };

export function RankBars({ title, items }: { title: string; items: Item[] }) {
  const max = Math.max(...items.map((i) => i.value));
  return (
    <section className="min-w-0 rounded-xl border border-line bg-card p-5">
      <h3 className="text-sm font-medium text-ink">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item, i) => (
          <li key={item.label} className="grid grid-cols-[minmax(0,9.5rem)_1fr_2rem] items-center gap-3 text-sm">
            <span className="min-w-0">
              <span className="block truncate text-ink">{item.label}</span>
              {item.sub && <span className="block truncate text-xs text-muted">{item.sub}</span>}
            </span>
            <span aria-hidden className="h-2 overflow-clip rounded-r bg-code">
              <span className="bar block h-full rounded-r" style={{ width: `${(item.value / max) * 100}%`, background: i === 0 ? "var(--color-accent)" : "color-mix(in srgb, var(--color-accent) 45%, transparent)" }} />
            </span>
            <span className="text-right tabular-nums text-muted">{item.value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
