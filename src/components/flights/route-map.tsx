// After 21st.dev "World Map" by manuarora700 (Aceternity UI), id 999
import DottedMap from "dotted-map";
import { airports, type Code } from "@/lib/flights";

type Region = { lat: { min: number; max: number }; lng: { min: number; max: number } };
type Props = { region: Region; routes: { a: Code; b: Code; count: number }[]; labels: Code[]; label: string };

/** Rendered at build time; no script reaches the browser. */
export function RouteMap({ region, routes, labels, label }: Props) {
  const map = new DottedMap({ height: 60, grid: "diagonal", region });
  const { width, height } = map.image;
  const dots = map.getPoints().map((p) => `M${+p.x.toFixed(2)} ${+p.y.toFixed(2)}h0`).join("");

  const inside = (c: Code) => {
    const { lat, lng } = airports[c];
    return lat >= region.lat.min && lat <= region.lat.max && lng >= region.lng.min && lng <= region.lng.max;
  };
  const shown = routes.filter((r) => inside(r.a) && inside(r.b));
  const at = (c: Code) => map.getPin(airports[c])!;
  const used = [...new Set(shown.flatMap((r) => [r.a, r.b]))];
  const unit = width / 100;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="h-auto w-full">
      <path d={dots} stroke="var(--color-muted)" strokeOpacity="0.35" strokeWidth="0.45" strokeLinecap="round" />
      {shown.map((r, i) => {
        const [s, e] = [at(r.a), at(r.b)];
        const lift = Math.hypot(e.x - s.x, e.y - s.y) * 0.22;
        return (
          <path
            key={`${r.a}${r.b}`}
            d={`M${s.x} ${s.y}Q${(s.x + e.x) / 2} ${Math.min(s.y, e.y) - lift} ${e.x} ${e.y}`}
            fill="none"
            stroke="var(--color-accent)"
            strokeOpacity={0.55 + Math.min(r.count, 4) * 0.1}
            strokeWidth={unit * (0.15 + Math.min(r.count, 4) * 0.05)}
            pathLength={1}
            className="route"
            style={{ "--delay": `${i * 60}ms` } as React.CSSProperties}
          />
        );
      })}
      {used.map((c) => (
        <circle key={c} cx={at(c).x} cy={at(c).y} r={unit * 0.5} fill="var(--color-accent)">
          <title>{c}</title>
        </circle>
      ))}
      {labels.filter((c) => used.includes(c)).map((c) => (
        <text key={c} x={at(c).x} y={at(c).y + unit * 2.6} textAnchor="middle" className="map-label" style={{ "--unit": `${unit}px` } as React.CSSProperties} fill="var(--color-ink)" stroke="var(--color-card)" strokeWidth={unit * 0.4} paintOrder="stroke">
          {c}
        </text>
      ))}
    </svg>
  );
}
