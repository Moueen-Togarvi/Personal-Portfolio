<script lang="ts">
	import { onMount } from "svelte";
	import type { ContributionDay } from "$lib/server/github";

	let {
		weeks,
		colors,
		cell = 10,
		gap = 3,
		radius = 2,
		months = false,
		monthColor = "#888",
		snake = false,
		snakeColor = "#f26b3a",
		paused = $bindable(false),
		playing = $bindable(false),
		score = $bindable(0)
	}: {
		weeks: (ContributionDay | null)[][];
		colors: string[];
		cell?: number;
		gap?: number;
		radius?: number;
		months?: boolean;
		monthColor?: string;
		snake?: boolean;
		snakeColor?: string;
		paused?: boolean;
		playing?: boolean;
		score?: number;
	} = $props();

	const step = $derived(cell + gap);
	const top = $derived(months ? 16 : 0);
	const width = $derived(weeks.length * step - gap);
	const height = $derived(top + 7 * step - gap);

	const monthLabels = $derived.by(() => {
		const out: { x: number; label: string }[] = [];
		let last = -1;
		weeks.forEach((w, i) => {
			const first = w.find(Boolean);
			if (!first) return;
			const m = new Date(first.date + "T00:00:00Z").getUTCMonth();
			if (m !== last) {
				if (i < weeks.length - 2) out.push({ x: i * step, label: new Date(first.date + "T00:00:00Z").toLocaleString("en-US", { month: "short", timeZone: "UTC" }) });
				last = m;
			}
		});
		// drop a label that would overlap the next one
		return out.filter((m, i) => i === out.length - 1 || out[i + 1].x - m.x >= step * 3);
	});

	/* ---------- Snake ---------- */
	type P = [number, number];
	let body = $state<P[]>([]);
	let eaten = $state(new Set<string>());
	let dir: P = [0, 1];
	let queued: P | null = null;
	let tick: ReturnType<typeof setInterval> | undefined;
	let autoIndex = 0;
	const cols = $derived(weeks.length);
	const key = (p: P) => `${p[0]}:${p[1]}`;

	// Serpentine path through every cell: down column 0, up column 1, ...
	const path = $derived.by(() => {
		const out: P[] = [];
		for (let c = 0; c < cols; c++) for (let r = 0; r < 7; r++) out.push([c, c % 2 ? 6 - r : r]);
		return out;
	});

	function levelAt(p: P) {
		const d = weeks[p[0]]?.[p[1]];
		return d && !eaten.has(key(p)) ? d.level : 0;
	}

	function resetAuto() {
		autoIndex = 0;
		body = path.slice(0, 5).reverse();
		eaten = new Set();
	}

	function autoStep() {
		autoIndex++;
		if (autoIndex + 5 >= path.length) {
			resetAuto();
			return;
		}
		const head = path[autoIndex + 4];
		if (levelAt(head) > 0) eaten = new Set(eaten).add(key(head));
		body = [head, ...body.slice(0, -1)];
	}

	function playStep() {
		if (queued) {
			dir = queued;
			queued = null;
		}
		const h = body[0];
		const next: P = [(h[0] + dir[0] + cols) % cols, (h[1] + dir[1] + 7) % 7];
		if (body.slice(0, -1).some((b) => b[0] === next[0] && b[1] === next[1])) {
			stopGame();
			return;
		}
		const grow = levelAt(next) > 0;
		if (grow) {
			eaten = new Set(eaten).add(key(next));
			score += 1;
		}
		body = [next, ...(grow ? body : body.slice(0, -1))];
	}

	function run() {
		clearInterval(tick);
		if (!snake || paused) return;
		tick = setInterval(playing ? playStep : autoStep, playing ? 110 : 140);
	}

	export function startGame() {
		playing = true;
		paused = false;
		score = 0;
		eaten = new Set();
		const mid = Math.floor(cols / 2);
		body = [[mid, 3], [mid - 1, 3], [mid - 2, 3]];
		dir = [1, 0];
		run();
	}

	function stopGame() {
		playing = false;
		resetAuto();
		run();
	}

	function onKey(e: KeyboardEvent) {
		if (!playing) return;
		const map: Record<string, P> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
		const nd = map[e.key];
		if (!nd) {
			if (e.key === "Escape") stopGame();
			return;
		}
		e.preventDefault();
		if (nd[0] === -dir[0] && nd[1] === -dir[1]) return;
		queued = nd;
	}

	onMount(() => {
		if (!snake) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduce) paused = true;
		resetAuto();
		return () => clearInterval(tick);
	});

	$effect(() => {
		// restart the loop whenever pause/play state changes
		void paused;
		void playing;
		if (snake && body.length) run();
	});

	const isSnake = (c: number, r: number) => body.findIndex((b) => b[0] === c && b[1] === r);
</script>

<svelte:window onkeydown={onKey} />

<svg viewBox="0 0 {width} {height}" class="graph" role="img" aria-label="GitHub contribution graph">
	{#if months}
		{#each monthLabels as m}
			<text x={m.x} y="10" font-size="10" fill={monthColor}>{m.label}</text>
		{/each}
	{/if}
	{#each weeks as week, c}
		{#each week as day, r}
			{#if day}
				{@const s = snake ? isSnake(c, r) : -1}
				<rect
					x={c * step}
					y={top + r * step}
					width={cell}
					height={cell}
					rx={radius}
					fill={s >= 0 ? snakeColor : colors[snake ? levelAt([c, r]) : day.level]}
					opacity={s > 0 ? 1 - s * 0.12 : 1}
				>
					<title>{day.count} contribution{day.count === 1 ? "" : "s"} on {day.date}</title>
				</rect>
			{/if}
		{/each}
	{/each}
</svg>

<style>
	.graph {
		width: 100%;
		height: auto;
		display: block;
	}
	rect {
		transition: fill 0.25s;
	}
</style>
