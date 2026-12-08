import type { Metadata } from "next";
import { FlightLog, duration } from "@/components/flights/flight-log";
import { Globe } from "@/components/flights/globe";
import { NumberTicker } from "@/components/flights/number-ticker";
import { RankBars } from "@/components/flights/rank-bars";
import { RouteMap } from "@/components/flights/route-map";
import { aircraftNames, airports, flights, routes, tally, type Code } from "@/lib/flights";
import { dict, type Lang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

const copy = {
  en: {
    description: "The flights Simon Gloël has taken since 2019: routes on a globe and maps, distances, airports, airlines and aircraft.",
    intro: (from: string, to: string) => `My logbook, from ${from} to ${to}.`,
    globe: "Globe with all flown routes", drag: "Drag to turn the globe.",
    flights: "Flights", km: "Kilometres", hours: "Hours in the air", airports: "Airports", countries: "Countries", airlines: "Airlines",
    around: (x: string) => `${x} times around the Earth`, longest: "Longest",
    world: "World", near: "Europe and the Middle East", mapWorld: "World map with all flown routes", mapNear: "Map of the routes in Europe and the Middle East",
    perYear: "Flights per year", topAirports: "Airports by departures and arrivals", topRoutes: "Routes flown most", topAirlines: "Airlines", topAircraft: "Aircraft types", cabin: "Cabin class",
    log: "Routes by year",
    words: { cabins: { E: "Economy", "E+": "Premium Economy", B: "Business" }, flightOne: "flight", flightMany: "flights" },
  },
  de: {
    description: "Die Flüge von Simon Gloël seit 2019: Strecken auf Globus und Karten, Entfernungen, Flughäfen, Airlines und Flugzeuge.",
    intro: (from: string, to: string) => `Mein Flugbuch, von ${from} bis ${to}.`,
    globe: "Globus mit allen geflogenen Strecken", drag: "Zum Drehen ziehen.",
    flights: "Flüge", km: "Kilometer", hours: "Stunden in der Luft", airports: "Flughäfen", countries: "Länder", airlines: "Airlines",
    around: (x: string) => `${x}-mal um die Erde`, longest: "Am längsten",
    world: "Welt", near: "Europa und Naher Osten", mapWorld: "Weltkarte mit allen geflogenen Strecken", mapNear: "Karte der Strecken in Europa und im Nahen Osten",
    perYear: "Flüge pro Jahr", topAirports: "Flughäfen nach Starts und Landungen", topRoutes: "Häufigste Strecken", topAirlines: "Airlines", topAircraft: "Flugzeugtypen", cabin: "Reiseklasse",
    log: "Strecken nach Jahren",
    words: { cabins: { E: "Economy", "E+": "Premium Economy", B: "Business" }, flightOne: "Flug", flightMany: "Flüge" },
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return {
    title: dict[lang].flights,
    description: copy[lang].description,
    alternates: { canonical: `/${lang}/flights/`, languages: { en: "/en/flights/", de: "/de/flights/", "x-default": "/en/flights/" } },
  };
}

const markers = Object.values(airports).map((a) => [a.lat, a.lng] as [number, number]);
const arcs = routes.map(({ a, b }) => ({ from: [airports[a].lat, airports[a].lng] as [number, number], to: [airports[b].lat, airports[b].lng] as [number, number] }));

export default async function Flights({ params }: Props) {
  const lang = (await params).lang as Lang;
  const c = copy[lang];
  const locale = lang === "de" ? "de-DE" : "en-GB";

  const first = flights.at(-1)!.year;
  const last = flights[0].year;
  const km = flights.reduce((s, f) => s + f.km, 0);
  const hours = Math.round(flights.reduce((s, f) => s + f.minutes, 0) / 60);
  const visited = tally(flights.flatMap((f) => [f.from, f.to]));
  const longest = flights.reduce((a, b) => (b.minutes > a.minutes ? b : a));
  const stats = [
    { label: c.flights, value: flights.length },
    { label: c.km, value: km, sub: c.around((km / 40075).toLocaleString(locale, { maximumFractionDigits: 1 })) },
    { label: c.hours, value: hours, sub: `${c.longest}: ${longest.from}-${longest.to}, ${duration(longest.minutes)}` },
    { label: c.airports, value: visited.length },
    { label: c.countries, value: new Set(visited.map(([code]) => airports[code as Code].country)).size },
    { label: c.airlines, value: new Set(flights.map((f) => f.airline)).size },
  ];

  const years = Array.from({ length: last - first + 1 }, (_, i) => first + i).map((y) => ({ label: String(y), value: flights.filter((f) => f.year === y).length }));
  const bars = (values: string[], top = 6) => tally(values).slice(0, top).map(([label, value]) => ({ label, value }));

  return (
    <>
      <h1 className="pt-6 font-serif text-4xl text-ink">{dict[lang].flights}</h1>
      <p className="mt-3 text-muted">{c.intro(String(first), String(last))}</p>

      <div className="mt-6">
        <Globe markers={markers} arcs={arcs} label={c.globe} />
        <p className="mt-2 text-center text-xs text-muted">{c.drag}</p>
      </div>

      <div className="lg:-mx-32">
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col bg-card p-4 sm:p-5">
              <dt className="text-xs uppercase tracking-wide text-muted">{s.label}</dt>
              <dd className="mt-1 font-serif text-4xl tabular-nums text-ink">
                <NumberTicker value={s.value} locale={locale} />
              </dd>
              {s.sub && <dd className="mt-1 text-xs text-muted">{s.sub}</dd>}
            </div>
          ))}
        </dl>

        {[
          { title: c.world, label: c.mapWorld, region: { lat: { min: 5, max: 68 }, lng: { min: -135, max: 135 } }, labels: ["SFO", "CLT", "MUC", "DXB", "PEK"] as Code[] },
          { title: c.near, label: c.mapNear, region: { lat: { min: 22, max: 57 }, lng: { min: -9, max: 62 } }, labels: ["LHR", "BER", "FRA", "MUC", "PMI", "SPU", "OTP", "HRG", "DXB"] as Code[] },
        ].map((m) => (
          <figure key={m.title} className="route-figure mt-6 rounded-xl border border-line bg-card p-3 sm:p-5">
            <figcaption className="mb-2 text-sm font-medium text-ink">{m.title}</figcaption>
            <RouteMap region={m.region} routes={routes} labels={m.labels} label={m.label} />
          </figure>
        ))}

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <RankBars title={c.perYear} items={years} />
          <RankBars title={c.topAirports} items={visited.slice(0, 8).map(([code, value]) => ({ label: code, sub: airports[code as Code].city[lang], value }))} />
          <RankBars title={c.topRoutes} items={routes.slice(0, 6).map((r) => ({ label: `${r.a} - ${r.b}`, value: r.count }))} />
          <RankBars title={c.topAirlines} items={bars(flights.map((f) => f.airline), 7)} />
          <RankBars title={c.topAircraft} items={bars(flights.map((f) => aircraftNames[f.aircraft]), 8)} />
          <RankBars title={c.cabin} items={bars(flights.map((f) => c.words.cabins[f.cabin]))} />
        </div>
      </div>

      <h2 className="mt-20 text-sm font-medium uppercase tracking-wide text-muted">{c.log}</h2>
      <FlightLog flights={flights} lang={lang} words={c.words} />
    </>
  );
}
