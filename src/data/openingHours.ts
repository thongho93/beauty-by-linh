// Åpningstidene fra content/salong.json, gjort klare for kontaktseksjonen og søkemotorene.
import salon from "../../content/salong.json";

export type Day = "mon" | "fri" | "sat" | "sun";

type DayEntry = { stengt?: boolean; fra?: string; til?: string };

const hours = salon.apningstider as Record<"hverdager" | "lordag" | "sondag", DayEntry>;

const periods = [
  {
    from: "mon" as Day,
    to: "fri" as Day,
    entry: hours.hverdager,
    names: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
  { from: "sat" as Day, to: "sat" as Day, entry: hours.lordag, names: ["Saturday"] },
  { from: "sun" as Day, to: "sun" as Day, entry: hours.sondag, names: ["Sunday"] },
].map(({ entry, ...period }) => ({
  ...period,
  open: entry.stengt ? null : { opens: entry.fra!, closes: entry.til! },
}));

const text = (open: { opens: string; closes: string } | null) =>
  open ? `${open.opens}–${open.closes}` : null;

/** Radene som vises. Dager etter hverandre med samme tider slås sammen. null betyr stengt. */
export const openingRows = periods.reduce<{ from: Day; to: Day; hours: string | null }[]>(
  (rows, { from, to, open }) => {
    const previous = rows.at(-1);
    if (previous && previous.hours === text(open)) previous.to = to;
    else rows.push({ from, to, hours: text(open) });
    return rows;
  },
  [],
);

/** Åpne dager gruppert etter klokkeslett, slik søkemotorene leser dem. */
export const openingSpecs = periods.reduce<{ days: string[]; opens: string; closes: string }[]>(
  (specs, { names, open }) => {
    if (!open) return specs;
    const same = specs.find((s) => s.opens === open.opens && s.closes === open.closes);
    if (same) same.days.push(...names);
    else specs.push({ days: [...names], ...open });
    return specs;
  },
  [],
);
