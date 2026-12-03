export type ContributionDay = { date: string; level: number; count: number };
export type Contributions = {
	username: string;
	total: number;
	/** 7-day columns, oldest first. Each week starts on Sunday. */
	weeks: (ContributionDay | null)[][];
};

const TTL = 60 * 60 * 1000;
const FAILED_TTL = 5 * 60 * 1000;
const cache = new Map<string, { at: number; data: Contributions | null }>();
const inflight = new Map<string, Promise<Contributions | null>>();

export function githubUsername(url?: string | null): string | null {
	if (!url) return null;
	const m = url.match(/github\.com\/([A-Za-z0-9-]+)/);
	return m ? m[1] : null;
}

/** Public contribution calendar for a GitHub user, cached for an hour (failures for 5 minutes). Returns null on any failure. */
export async function getContributions(username: string | null): Promise<Contributions | null> {
	if (!username) return null;
	const hit = cache.get(username);
	if (hit && Date.now() - hit.at < (hit.data ? TTL : FAILED_TTL)) return hit.data;

	// Visitors arriving together share one request
	let pending = inflight.get(username);
	if (!pending) {
		pending = fetchContributions(username).finally(() => inflight.delete(username));
		inflight.set(username, pending);
	}
	return pending;
}

async function fetchContributions(username: string): Promise<Contributions | null> {
	let data: Contributions | null = null;
	try {
		const res = await fetch(`https://github.com/users/${username}/contributions`, {
			headers: { 'User-Agent': 'Mozilla/5.0 (portfolio)' },
			signal: AbortSignal.timeout(15000)
		});
		if (res.ok) data = parse(username, await res.text());
	} catch (e) {
		console.error('GitHub contributions fetch failed:', e);
	}
	cache.set(username, { at: Date.now(), data });
	return data;
}

function parse(username: string, html: string): Contributions | null {
	const counts = new Map<string, number>();
	for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)</g)) {
		const n = m[2].match(/^(\d[\d,]*) contribution/);
		counts.set(m[1], n ? Number(n[1].replace(/,/g, '')) : 0);
	}

	const days: ContributionDay[] = [];
	for (const m of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
		const tag = m[0];
		const date = tag.match(/data-date="([^"]+)"/)?.[1];
		const level = Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0);
		const id = tag.match(/id="([^"]+)"/)?.[1] ?? '';
		if (date) days.push({ date, level, count: counts.get(id) ?? 0 });
	}
	if (days.length === 0) return null;
	days.sort((a, b) => a.date.localeCompare(b.date));

	const weeks: (ContributionDay | null)[][] = [];
	let week: (ContributionDay | null)[] = Array(new Date(days[0].date + 'T00:00:00Z').getUTCDay()).fill(null);
	for (const d of days) {
		week.push(d);
		if (week.length === 7) {
			weeks.push(week);
			week = [];
		}
	}
	if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);

	const totalText = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)/)?.[1];
	const total = totalText ? Number(totalText.replace(/,/g, '')) : days.reduce((s, d) => s + d.count, 0);

	return { username, total, weeks };
}
