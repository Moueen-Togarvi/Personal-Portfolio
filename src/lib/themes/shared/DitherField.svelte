<script lang="ts">
	import { onMount } from "svelte";

	/**
	 * Animated ordered-dither texture: a slowly drifting noise field drawn as square pixels
	 * through a 4x4 Bayer matrix, dense at the top and fading out towards the bottom.
	 */
	let {
		color = [51, 97, 232],
		fade = [214, 220, 245],
		cell = 6,
		height = 620,
		opacity = 1,
		density = 0,
		fadeOut = true
	}: {
		color?: number[];
		fade?: number[];
		cell?: number;
		height?: number;
		opacity?: number;
		/** Extra fill: 0 gives separate clouds, ~0.3 gives a dense band with only small gaps */
		density?: number;
		/** Soften the bottom edge into the page; off when the texture fills a box */
		fadeOut?: boolean;
	} = $props();

	let canvas: HTMLCanvasElement;

	// 4x4 Bayer thresholds, normalised to 0..1
	const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

	// Small seeded value-noise in 3D (x, y, time)
	const PERM = new Uint8Array(512);
	{
		const p = Array.from({ length: 256 }, (_, i) => i);
		let s = 1337;
		for (let i = 255; i > 0; i--) {
			s = (s * 16807) % 2147483647;
			const j = s % (i + 1);
			[p[i], p[j]] = [p[j], p[i]];
		}
		for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
	}
	const hash = (x: number, y: number, z: number) => PERM[PERM[PERM[x & 255] + (y & 255)] + (z & 255)] / 255;
	const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
	const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

	function noise(x: number, y: number, z: number) {
		const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
		const xf = smooth(x - xi), yf = smooth(y - yi), zf = smooth(z - zi);
		const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz);
		return lerp(
			lerp(lerp(c(0, 0, 0), c(1, 0, 0), xf), lerp(c(0, 1, 0), c(1, 1, 0), xf), yf),
			lerp(lerp(c(0, 0, 1), c(1, 0, 1), xf), lerp(c(0, 1, 1), c(1, 1, 1), xf), yf),
			zf
		);
	}

	onMount(() => {
		const ctx = canvas.getContext("2d")!;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let cols = 0, rows = 0, raf = 0, last = 0, visible = true;
		const start = performance.now();

		function resize() {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = canvas.clientWidth;
			canvas.width = Math.round(w * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			cols = Math.ceil(w / cell);
			rows = Math.ceil(height / cell);
		}

		function draw(t: number) {
			const z = t * 0.00006;
			ctx.clearRect(0, 0, cols * cell, rows * cell);
			const dot = cell - 2;
			for (let r = 0; r < rows; r++) {
				const yN = r / rows; // 0 top .. 1 bottom
				// full strength at the top, gone by the bottom edge
				const fall = Math.pow(1 - yN, 1.35);
				const shade = Math.min(1, Math.max(0, (yN - 0.12) * 2.4));
				ctx.fillStyle = `rgb(${lerp(color[0], fade[0], shade) | 0},${lerp(color[1], fade[1], shade) | 0},${lerp(color[2], fade[2], shade) | 0})`;
				for (let c = 0; c < cols; c++) {
					const px = c * cell * 0.0021;
					const py = r * cell * 0.0021;
					// rotate the sample grid so cloud edges sweep diagonally instead of lining up with the axes
					const x = px * 0.87 - py * 0.5;
					const y = px * 0.5 + py * 0.87;
					// big drifting clouds plus a finer breakup layer
					const n = noise(x + z * 5, y * 1.25 - z * 1.5, z) * 0.78 + noise(x * 3.3 + 7.1, y * 3.3 + z * 3, z * 2) * 0.22;
					// high contrast so cloud cores go solid and gaps stay empty, then thin out downwards
					const v = (n - 0.42) * 4.4 * fall + (fall - 0.5) * 0.45 + density * fall;
					if (v > BAYER[(r & 3) * 4 + (c & 3)]) ctx.fillRect(c * cell, r * cell, dot, dot);
				}
			}
		}

		function frame(now: number) {
			raf = requestAnimationFrame(frame);
			if (!visible || now - last < 66) return; // ~15 fps is plenty for a slow drift
			last = now;
			draw(now - start);
		}

		resize();
		draw(0);
		if (!reduce) raf = requestAnimationFrame(frame);

		const ro = new ResizeObserver(() => {
			resize();
			draw(performance.now() - start);
		});
		ro.observe(canvas);
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
		io.observe(canvas);
		const onVis = () => (visible = !document.hidden);
		document.addEventListener("visibilitychange", onVis);

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			io.disconnect();
			document.removeEventListener("visibilitychange", onVis);
		};
	});
</script>

<canvas
	class:fade={fadeOut}
	bind:this={canvas}
	aria-hidden="true"
	style="height:{height}px; opacity:{opacity}"
></canvas>

<style>
	canvas {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		pointer-events: none;
		/* soften the bottom edge into the page background */
		transition: opacity 0.4s;
	}
	canvas.fade {
		/* soften the bottom edge into the page background */
		mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
		-webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
	}
</style>
