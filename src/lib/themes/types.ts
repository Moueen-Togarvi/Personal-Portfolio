import type { getPortfolio } from '$lib/server/portfolio';

export type ThemeData = Awaited<ReturnType<typeof getPortfolio>>;

/** "March 19, 2026"; falls back to the raw text when it is not a date. */
export function longDate(d: string | Date) {
	const date = new Date(d);
	return isNaN(date.getTime())
		? String(d)
		: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
