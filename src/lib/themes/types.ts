import type { getPortfolio } from '$lib/server/portfolio';

export type ThemeData = Awaited<ReturnType<typeof getPortfolio>>;

export const handle = (url?: string | null) => url?.replace(/\/$/, '').split('/').pop() ?? '';

export function shortDate(d: string | Date) {
	const date = typeof d === 'string' ? new Date(d) : d;
	if (isNaN(date.getTime())) return String(d);
	return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}
