/**
 * Seasonal decorations. Christmas switches itself on from 1 December to 6 January (Sri Lanka time),
 * so it never needs to be removed by hand.
 *
 * Override in Vercel with NEXT_PUBLIC_SEASONAL_THEME:
 *   "off"       → never show decorations
 *   "christmas" → always show Christmas decorations
 */
export type SeasonalTheme = "christmas" | null;

export function getSeasonalTheme(now = new Date()): SeasonalTheme {
  const override = process.env.NEXT_PUBLIC_SEASONAL_THEME?.trim().toLowerCase();
  if (override === "off") return null;
  if (override === "christmas") return "christmas";

  const [month, day] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Colombo", month: "numeric", day: "numeric" })
    .formatToParts(now)
    .filter((p) => p.type === "month" || p.type === "day")
    .map((p) => Number(p.value));

  return month === 12 || (month === 1 && day <= 6) ? "christmas" : null;
}
