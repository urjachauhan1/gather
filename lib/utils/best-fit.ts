export type DateTally = {
  id: string;
  /** Calendar date (YYYY-MM-DD), used to break ties in favor of the earliest. */
  date: string;
  yes: number;
  maybe: number;
};

/**
 * The "Best fit" date (PROJECT_SPEC §3.4): most "yes" answers, then most
 * "maybe", then the earliest date. Returns undefined for an empty list.
 */
export function bestFitDate<T extends DateTally>(tallies: T[]): T | undefined {
  return tallies.reduce<T | undefined>((best, tally) => {
    if (!best) return tally;
    if (tally.yes !== best.yes) return tally.yes > best.yes ? tally : best;
    if (tally.maybe !== best.maybe) return tally.maybe > best.maybe ? tally : best;
    return tally.date < best.date ? tally : best;
  }, undefined);
}
