import { airports, type Flight } from "@/lib/flights";
import type { Lang } from "@/lib/i18n";

type Words = { flightOne: string; flightMany: string };

export function duration(minutes: number) {
  return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}`;
}

/** One card per year with its trips in order, there and back as one. */
export function FlightLog({ flights, lang, words }: { flights: Flight[]; lang: Lang; words: Words }) {
  const locale = lang === "de" ? "de-DE" : "en-GB";
  const years = [...new Set(flights.map((f) => f.year))];
  return (
    <ol className="mt-6 space-y-4">
      {years.map((year) => {
        const inYear = flights.filter((f) => f.year === year);
        // Rows are newest first; a trip reads from its oldest flight on.
        // A flight back turns the open outbound into one round trip, so a route flown twice shows twice.
        const trips: { from: Flight["from"]; to: Flight["to"]; back: boolean }[] = [];
        for (const { from, to } of [...inYear].reverse()) {
          const out = trips.find((t) => !t.back && t.from === to && t.to === from);
          if (out) out.back = true;
          else trips.push({ from, to, back: false });
        }
        return (
          <li key={year} className="rounded-xl border border-line bg-card p-4">
            <h3 className="flex items-baseline justify-between text-sm">
              <span className="font-medium text-ink">{year}</span>
              <span className="tabular-nums text-muted">
                {inYear.length} {inYear.length === 1 ? words.flightOne : words.flightMany} · {inYear.reduce((s, f) => s + f.km, 0).toLocaleString(locale)} km
              </span>
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {trips.map(({ from, to, back }, i) => (
                <li key={i} className="rounded-full bg-code px-3 py-1 text-sm text-ink">
                  {airports[from].city[lang]} <span className="text-accent">{back ? "⇄" : "→"}</span> {airports[to].city[lang]}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
