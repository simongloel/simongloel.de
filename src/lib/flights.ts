import assert from "node:assert/strict";

// [name, city en, city de, country, lat, lng]
const airportData = {
  ARW: ["Arad", "Arad", "Arad", "RO", 46.1766, 21.262],
  BER: ["Berlin Brandenburg", "Berlin", "Berlin", "DE", 52.3667, 13.5033],
  CLT: ["Charlotte Douglas", "Charlotte", "Charlotte", "US", 35.214, -80.9431],
  DEB: ["Debrecen", "Debrecen", "Debrecen", "HU", 47.4889, 21.6153],
  DWC: ["Al Maktoum", "Dubai", "Dubai", "AE", 24.8964, 55.1614],
  DXB: ["Dubai International", "Dubai", "Dubai", "AE", 25.2532, 55.3657],
  FMM: ["Memmingen", "Memmingen", "Memmingen", "DE", 47.9888, 10.2395],
  FRA: ["Frankfurt", "Frankfurt", "Frankfurt", "DE", 50.0379, 8.5622],
  HRG: ["Hurghada", "Hurghada", "Hurghada", "EG", 27.1783, 33.7994],
  IAD: ["Washington Dulles", "Washington", "Washington", "US", 38.9531, -77.4565],
  LHR: ["Heathrow", "London", "London", "GB", 51.47, -0.4543],
  MUC: ["Munich", "Munich", "München", "DE", 48.3538, 11.7861],
  NUE: ["Nuremberg", "Nuremberg", "Nürnberg", "DE", 49.4987, 11.078],
  OTP: ["Henri Coandă", "Bucharest", "Bukarest", "RO", 44.5711, 26.085],
  PEK: ["Beijing Capital", "Beijing", "Peking", "CN", 40.0799, 116.6031],
  PMI: ["Palma de Mallorca", "Palma", "Palma", "ES", 39.5517, 2.7388],
  SFO: ["San Francisco", "San Francisco", "San Francisco", "US", 37.6213, -122.379],
  SHE: ["Shenyang Taoxian", "Shenyang", "Shenyang", "CN", 41.6398, 123.4834],
  SPU: ["Split", "Split", "Split", "HR", 43.5389, 16.298],
  TSR: ["Timișoara", "Timișoara", "Timișoara", "RO", 45.8099, 21.3379],
  ZRH: ["Zurich", "Zurich", "Zürich", "CH", 47.4582, 8.5555],
} as const;

export type Code = keyof typeof airportData;

export const airports = Object.fromEntries(
  Object.entries(airportData).map(([code, [name, en, de, country, lat, lng]]) => [code, { code, name, city: { en, de }, country, lat, lng }]),
) as Record<Code, { code: Code; name: string; city: { en: string; de: string }; country: string; lat: number; lng: number }>;

export const aircraftNames: Record<string, string> = {
  A19N: "Airbus A319neo", A21N: "Airbus A321neo", A319: "Airbus A319", A320: "Airbus A320", A321: "Airbus A321",
  A332: "Airbus A330-200", A359: "Airbus A350-900", A388: "Airbus A380-800", B738: "Boeing 737-800",
  B748: "Boeing 747-8", B777: "Boeing 777", B77W: "Boeing 777-300ER", CRJ9: "Bombardier CRJ900", E170: "Embraer 170",
};

type Cabin = "E" | "E+" | "B";
// year, from, to, km, minutes in the air, airline, aircraft, cabin
// Dates, times, flight numbers and registrations stay out on purpose: this repository is public.
type Row = [number, Code, Code, number, number, string, string, Cabin];

const rows: Row[] = [
  [2026, "ARW", "FMM", 858, 105, "Wizz Air", "", "E"],
  [2026, "FMM", "ARW", 858, 100, "Wizz Air", "", "E"],
  [2026, "FRA", "MUC", 299, 55, "Lufthansa", "", "E"],
  [2026, "SFO", "FRA", 9159, 650, "United Airlines", "B777", "E"],
  [2026, "FRA", "SFO", 9159, 675, "Lufthansa", "B748", "E"],
  [2026, "MUC", "FRA", 299, 60, "Lufthansa", "A320", "E"],
  [2026, "SFO", "FRA", 9159, 645, "Lufthansa", "B748", "E"],
  [2026, "FRA", "SFO", 9159, 675, "Lufthansa", "B748", "E"],
  [2025, "FRA", "NUE", 190, 45, "Lufthansa", "CRJ9", "B"],
  [2025, "MUC", "FRA", 299, 60, "Lufthansa", "A21N", "B"],
  [2025, "CLT", "MUC", 7360, 510, "Lufthansa", "A359", "B"],
  [2025, "IAD", "CLT", 518, 95, "Lufthansa", "E170", "B"],
  [2025, "FRA", "IAD", 6558, 535, "Lufthansa", "B748", "B"],
  [2025, "NUE", "FRA", 190, 45, "Lufthansa", "A319", "B"],
  [2025, "BER", "MUC", 463, 70, "Lufthansa", "A321", "E"],
  [2025, "DWC", "BER", 4638, 480, "Eurowings", "", "B"],
  [2025, "BER", "DWC", 4638, 320, "Eurowings", "", "B"],
  [2025, "PMI", "MUC", 1217, 125, "Eurowings", "A320", "E"],
  [2025, "MUC", "PMI", 1217, 130, "Eurowings", "A320", "E"],
  [2025, "LHR", "MUC", 943, 115, "Lufthansa", "", "E"],
  [2025, "MUC", "LHR", 943, 125, "Lufthansa", "", "E"],
  [2025, "HRG", "NUE", 3154, 285, "Air Cairo", "A320", "E"],
  [2024, "NUE", "HRG", 3154, 255, "Air Cairo", "A320", "E"],
  [2024, "FRA", "NUE", 190, 45, "Lufthansa", "", "E"],
  [2024, "ZRH", "FRA", 286, 60, "Lufthansa", "A19N", "E"],
  [2024, "FRA", "ZRH", 286, 55, "Lufthansa", "", "E"],
  [2024, "NUE", "FRA", 190, 50, "Lufthansa", "A19N", "E"],
  [2024, "TSR", "FMM", 876, 110, "Wizz Air", "", "E"],
  [2024, "FMM", "TSR", 876, 100, "Wizz Air", "", "E"],
  [2024, "DXB", "MUC", 4569, 405, "Lufthansa", "A359", "E"],
  [2024, "MUC", "DXB", 4569, 355, "Lufthansa", "A359", "E"],
  [2024, "SPU", "MUC", 639, 80, "Lufthansa", "", "E"],
  [2024, "MUC", "SPU", 639, 80, "Lufthansa", "", "E"],
  [2024, "DEB", "MUC", 739, 90, "Lufthansa", "A321", "E"],
  [2024, "MUC", "DEB", 739, 90, "Lufthansa", "A321", "B"],
  [2024, "PEK", "MUC", 7731, 600, "Air China", "B77W", "B"],
  [2024, "SHE", "PEK", 605, 95, "Air China", "A321", "B"],
  [2024, "PEK", "SHE", 605, 95, "Air China", "A332", "B"],
  [2024, "MUC", "PEK", 7731, 580, "Air China", "B77W", "B"],
  [2023, "OTP", "BER", 1268, 135, "Ryanair", "B738", "E"],
  [2023, "BER", "OTP", 1268, 130, "Ryanair", "B738", "E"],
  [2022, "OTP", "MUC", 1172, 125, "Lufthansa", "A321", "E"],
  [2022, "MUC", "OTP", 1172, 120, "Lufthansa", "A321", "E"],
  [2022, "PMI", "NUE", 1287, 140, "Ryanair", "A320", "E"],
  [2022, "BER", "PMI", 1648, 160, "Ryanair", "A320", "E"],
  [2019, "DXB", "MUC", 4569, 385, "Emirates", "A388", "E"],
  [2019, "MUC", "DXB", 4569, 365, "Emirates", "A388", "E+"],
];

function greatCircleKm(a: Code, b: Code) {
  const rad = Math.PI / 180;
  const [p, q] = [airports[a], airports[b]];
  const h = Math.sin(((q.lat - p.lat) * rad) / 2) ** 2 + Math.cos(p.lat * rad) * Math.cos(q.lat * rad) * Math.sin(((q.lng - p.lng) * rad) / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(h)));
}

export const flights = rows.map(([year, from, to, km, minutes, airline, aircraft, cabin]) => ({ year, from, to, km, minutes, airline, aircraft, cabin }));

export type Flight = (typeof flights)[number];

/** Counts values, most frequent first. */
export function tally(values: string[]) {
  const counts = new Map<string, number>();
  for (const v of values) if (v) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/** One entry per pair of airports, whichever direction was flown. */
export const routes = tally(flights.map((f) => [f.from, f.to].sort().join("-"))).map(([key, count]) => {
  const [a, b] = key.split("-") as [Code, Code];
  return { a, b, count };
});

// Runs during the static export, so a typo in a row fails the build.
for (const f of flights) {
  const row = `${f.year} ${f.from}-${f.to}`;
  assert.ok(airports[f.from] && airports[f.to] && f.airline, `unknown airport or airline: ${row}`);
  assert.ok(!f.aircraft || aircraftNames[f.aircraft], `unknown aircraft: ${row}`);
  assert.ok(Math.abs(f.km - greatCircleKm(f.from, f.to)) < f.km * 0.03 + 5, `distance looks wrong: ${row}`);
  assert.ok(f.minutes > 0 && f.minutes < 16 * 60, `duration looks wrong: ${row}`);
}
