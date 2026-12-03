<script lang="ts">
	import "@fontsource-variable/geist";
	import "@fontsource-variable/inter";
	import "@fontsource/poppins/300.css";
	import "@fontsource/poppins/400.css";
	import "@fontsource/poppins/500.css";
	import "@fontsource/poppins/600.css";
	import "@fontsource/caveat/400.css";
	import { onMount } from "svelte";
	import { slide } from "svelte/transition";
	import {
		Briefcase,
		Sparkles,
		Boxes,
		Layers,
		PenLine,
		Sun,
		Moon,
		ArrowRight,
		ArrowUpRight,
		Mail,
		Globe,
		Smartphone,
		Gamepad2,
		Cloud,
		Users,
		Crown,
		Plus,
		Coffee,
		MessageCircle,
		ChevronDown,
		Flame
	} from "lucide-svelte";
	import BrandIcon from "../shared/BrandIcon.svelte";
	import SiteFooter from "../shared/SiteFooter.svelte";
	import DitherField from "../shared/DitherField.svelte";
	import type { ThemeData } from "../types";

	let { data }: { data: ThemeData } = $props();

	const profile = $derived(data.profile);

	// "I'm a [box] & Founder of Voquarn": only the boxed role rotates
	const roles = $derived(data.heroRoles);
	let r1 = $state(0);
	const article = $derived(/^[aeiou]/i.test(roles[r1] ?? "") ? "an" : "a");

	let light = $state(false);

	// Services: list / grid / all (list with features), icon tile picked from the title
	let svcView = $state<"all" | "list" | "grid">("list");
	const svcStyle = (title: string) => {
		const t = title.toLowerCase();
		if (t.includes("saas")) return { icon: Cloud };
		if (t.includes("game")) return { icon: Gamepad2 };
		if (t.includes("crm")) return { icon: Users };
		if (t.includes("web")) return { icon: Globe };
		if (t.includes("app")) return { icon: Smartphone };
		return { icon: Sparkles };
	};

	// Work: which timeline items are expanded, and skill icons for their tech tiles
	let openExp = $state<Record<number, boolean>>({});
	const skillIcon = $derived.by(() => {
		const m = new Map<string, { icon: string; invert: boolean }>();
		for (const s of data.skills) m.set(s.name.toLowerCase(), { icon: s.icon, invert: s.invertIcon });
		return (name: string) => m.get(name.toLowerCase());
	});

	// Kind words: one row of cards gliding past like a train
	const quoteRows = $derived([data.testimonials]);
	const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

	// Lower sections
	// Skills: split into two rows that scroll in opposite directions
	const skillRows = $derived([data.skills.filter((_, i) => i % 2 === 0), data.skills.filter((_, i) => i % 2 === 1)]);
	const projectYear = (p: { title: string; createdAt?: Date | string }) =>
		p.createdAt ? new Date(p.createdAt).getFullYear() : new Date().getFullYear();
	// Gradient thumbnail for posts that have no image
	const thumb = (s: string) => {
		let h = 0;
		for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
		const a = h % 360;
		return `linear-gradient(135deg, hsl(${a} 30% 22%), hsl(${(a + 60) % 360} 25% 12%))`;
	};

	/* Dock: highlight the section in view */
	const sections = [
		{ id: "skills", label: "Skills", icon: Layers },
		{ id: "services", label: "Services", icon: Boxes },
		{ id: "work", label: "Work", icon: Briefcase },
		{ id: "portfolio", label: "Portfolio", icon: Sparkles },
		{ id: "writing", label: "Writing", icon: PenLine }
	];
	let active = $state("");

	onMount(() => {
		try {
			light = localStorage.getItem("ed-mode") === "light";
		} catch {}
		const a = setInterval(() => (r1 = (r1 + 1) % roles.length), 2800);
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) if (e.isIntersecting) active = e.target.id;
			},
			{ rootMargin: "-45% 0px -50% 0px" }
		);
		sections.forEach((s) => {
			const el = document.getElementById(s.id);
			if (el) io.observe(el);
		});
		return () => {
			clearInterval(a);
			io.disconnect();
		};
	});
	function toggleMode() {
		light = !light;
		try {
			localStorage.setItem("ed-mode", light ? "light" : "dark");
		} catch {}
	}
</script>

<svelte:head>
	<title>{profile.name} - {profile.authorRole}</title>
	<meta name="description" content="{profile.name}, {profile.authorRole} based in {profile.location}." />
</svelte:head>

<div class="ed" class:light id="top">
	<button class="mode-btn" onclick={toggleMode} aria-label="Toggle light mode">
		{#if light}<Moon size={16} />{:else}<Sun size={16} />{/if}
	</button>
	<main class="col">
		<!-- Hero -->
		<section class="hero">
			<div class="cover">
				<DitherField
					color={light ? [51, 97, 232] : [42, 74, 190]}
					fade={light ? [214, 220, 245] : [16, 22, 44]}
					opacity={light ? 1 : 0.9}
					density={light ? 0.2 : 0.4}
					height={640}
					fadeOut={false}
				/>
			</div>
			<div class="hero-top">
				<div class="avatar-wrap">
					<img src="/avatar.webp" alt={profile.name} class="avatar" width="112" height="112" />
				</div>
				<div class="hero-right socials">
					<a href={profile.twitter} target="_blank" rel="noopener" aria-label="X"><BrandIcon name="x" size={17} /></a>
					<a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><BrandIcon name="github" size={17} /></a>
					<a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><BrandIcon name="linkedin" size={17} /></a>
					<a href="mailto:{profile.email}" aria-label="Email"><BrandIcon name="mail" size={17} /></a>
					<a href={data.extraSocials.instagram} target="_blank" rel="noopener" aria-label="Instagram"><BrandIcon name="instagram" size={17} /></a>
					<a href={data.extraSocials.facebook} target="_blank" rel="noopener" aria-label="Facebook"><BrandIcon name="facebook" size={17} /></a>
				</div>

				<!-- availability, hand-drawn style to the left of the photo -->
				<div class="hire-pill">
					<span class="avail"><i></i>Available for freelance</span>
					<svg class="hire-arrow" viewBox="0 0 80 50" width="70" height="44" aria-hidden="true">
						<path d="M6 8 C 30 6, 52 18, 70 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
						<path d="M60 38 L71 41 L69 30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				</div>
			</div>

			<h1>
				{profile.name}
				<span class="meta-id">
					<svg class="flag" viewBox="0 0 30 20" width="22" height="15" role="img" aria-label="Pakistan">
						<rect width="30" height="20" rx="2.5" fill="#01411C" />
						<rect width="7.5" height="20" rx="2.5" fill="#fff" />
						<rect x="5" width="2.5" height="20" fill="#fff" />
						<circle cx="18.6" cy="10" r="5.4" fill="#fff" />
						<circle cx="20.3" cy="8.8" r="4.6" fill="#01411C" />
						<path d="M22.6 5.9l.55 1.65 1.75.02-1.4 1.04.52 1.67-1.42-1.02-1.42 1.02.52-1.67-1.4-1.04 1.75-.02z" fill="#fff" />
					</svg>
					<span>{data.age}</span>
				</span>
			</h1>
			<p class="iam">
				<span class="muted">I'm <span class="art"><span class="sizer" aria-hidden="true">an</span><span>{article}</span></span></span>
				<span class="selbox">
					{#each roles as r}<span class="sizer" aria-hidden="true">{r}</span>{/each}
					{#key r1}<span class="swap">{roles[r1]}</span>{/key}
					<i class="h tl"></i><i class="h tr"></i><i class="h bl"></i><i class="h br"></i>
				</span>
				<span class="fixed-role"><span class="muted">&amp;</span> <b>{data.heroFixedRole}</b></span>
			</p>
			<p class="lead">{data.heroIntro}</p>
			<div class="status-list">
				<div class="venture">
					<span class="v-ic"><Crown size={13} strokeWidth={1.75} /></span>
					<span class="v-role">{data.venture.role}</span>
					<span class="v-dot">·</span>
					{#each data.venture.companies as c, n}
						{#if n > 0}<span class="v-dot">&amp;</span>{/if}
						{#if c.href}
							<a class="v-name" href={c.href} target="_blank" rel="noopener">{c.name}</a>
						{:else}
							<span class="v-name">{c.name}</span>
						{/if}
					{/each}
				</div>
			</div>
		</section>

		<!-- Lower sections -->
		<div class="lower">
			<!-- Skills -->
			<section id="skills">
				<h2 class="hand">Skills</h2>
				<div class="sk-marquee">
					{#each skillRows as row, r}
						<div class="sk-lane">
							<div class="sk-track" class:rev={r === 1} style="--dur:{28 + r * 6}s">
								{#each [...row, ...row] as s, n}
									<span class="sk-pill" data-cat={s.category} aria-hidden={n >= row.length}>
										{#if s.icon.startsWith("http")}
											<img src={s.icon} alt="" class:inv={s.invertIcon && !light} />
										{:else if s.icon === "flame"}
											<Flame size={15} strokeWidth={1.75} />
										{:else}
											<Coffee size={15} strokeWidth={1.75} />
										{/if}
										{s.name}
									</span>
								{/each}
							</div>
						</div>
					{/each}
				</div>
			</section>

			<!-- Services -->
			<section id="services">
				<div class="svc-head">
					<span class="svc-label">Services</span>
					<div class="seg" role="group" aria-label="Services view">
						<button class:on={svcView === "all"} onclick={() => (svcView = "all")}>All</button>
						<button class:on={svcView === "list"} onclick={() => (svcView = "list")}>List</button>
						<button class:on={svcView === "grid"} onclick={() => (svcView = "grid")}>Grid</button>
					</div>
				</div>

				{#if svcView === "grid"}
					<div class="svc-grid">
						{#each data.services as s}
							{@const st = svcStyle(s.title)}
							<a class="svc-card" href="mailto:{profile.email}?subject={encodeURIComponent(s.title)}">
								<span class="tile big"><st.icon size={17} strokeWidth={1.75} /></span>
								<b>{s.title}</b>
								<span class="muted">{s.description}</span>
								<span class="chips">{#each s.features as f}<span class="chip">{f}</span>{/each}</span>
							</a>
						{/each}
					</div>
				{:else}
					<div class="svc-rows">
						{#each data.services as s, i}
							{@const st = svcStyle(s.title)}
							<div class="svc-item">
								<a class="svc-row" href="mailto:{profile.email}?subject={encodeURIComponent(s.title)}">
									<span class="svc-name"><span class="tile"><st.icon size={13} strokeWidth={1.75} /></span>{s.title}</span>
									<span class="svc-desc">{#if i === 0}<i class="live"></i>{/if}{s.description}</span>
								</a>
								{#if svcView === "all"}
									<div class="chips svc-feats">{#each s.features as f}<span class="chip">{f}</span>{/each}</div>
								{/if}
							</div>
						{/each}
					</div>
				{/if}
			</section>

			<!-- Work -->
			<section id="work">
				<h2 class="hand">Work</h2>
				<ol class="timeline">
					{#each data.experience as e, i}
						<li class:current={e.current}>
							<span class="node"></span>
							<div class="tl-head">
								<button class="tl-toggle" aria-expanded={!!openExp[i]} onclick={() => (openExp[i] = !openExp[i])}>
									<span class="co">{e.company}</span>
									{#if e.role.includes("project")}<span class="badge">Project-based</span>{/if}
									<span class="chev" class:up={openExp[i]}><ChevronDown size={15} /></span>
								</button>
								<span class="period" class:green={e.current}>{e.period}</span>
							</div>
							<div class="tl-role">{e.role.replace(", project-based", "")}</div>
							{#if openExp[i]}
								<div class="tl-more" transition:slide={{ duration: 250 }}>
									<p class="muted">{e.description}</p>
									{#if e.tech.length}
										<div class="tl-label">Technologies &amp; Tools</div>
										<div class="tl-tech">
											{#each e.tech as t}
												{@const ic = skillIcon(t)}
												<span class="tl-tile" title={t}>
													{#if ic && ic.icon.startsWith("http")}
														<img src={ic.icon} alt={t} class:inv={ic.invert && !light} />
													{:else}
														{t.slice(0, 2)}
													{/if}
												</span>
											{/each}
										</div>
									{/if}
									{#if e.highlights?.length}
										<div class="tl-label">What I did</div>
										<ul class="tl-did">
											{#each e.highlights as h}<li>{h}</li>{/each}
										</ul>
									{/if}
								</div>
							{/if}
						</li>
					{/each}
				</ol>
			</section>

			<!-- Sponsors -->
			<section id="sponsors">
				<h2 class="hand">Sponsors</h2>
				<p class="muted sp-lead">
					Support what I build. Already sponsoring?
					<a href="mailto:{profile.email}?subject=Sponsor%20spot" class="sp-claim">Claim your spot</a>
				</p>
				<div class="sp-row">
					{#each Array(data.sponsorLinks.openSlots) as _, i}
						<a class="sp-tile" style="--r:{[-3, 2, -1, 3][i % 4]}deg" href={data.sponsorLinks.github} target="_blank" rel="noopener" aria-label="Become a sponsor">
							<Plus size={22} />
						</a>
					{/each}
					<a class="sp-tile" style="--r:-2deg" href={data.sponsorLinks.github} target="_blank" rel="noopener" aria-label="Sponsor on GitHub">
						<BrandIcon name="github" size={26} /><span class="sp-badge"><Plus size={12} /></span>
					</a>
					<a class="sp-tile coffee" style="--r:2deg" href={data.sponsorLinks.coffee} target="_blank" rel="noopener" aria-label="Buy me a coffee">
						<Coffee size={26} /><span class="sp-badge orange"><Plus size={12} /></span>
					</a>
					<a class="sp-tile" style="--r:-1deg" href={profile.twitter} target="_blank" rel="noopener" aria-label="Chat on X">
						<BrandIcon name="x" size={22} /><span class="sp-badge"><MessageCircle size={11} /></span>
					</a>
				</div>
				<p class="faint sp-note">Cancel anytime. Sponsors get their name and logo on this site for as long as the sponsorship is active.</p>
			</section>

			<!-- Portfolio -->
			<section id="portfolio">
				<h2 class="hand">Portfolio</h2>
				<div class="rail">
					{#each data.projects as p}
						<a class="hl" href={p.link} target="_blank" rel="noopener">
							<div class="shot"><img src={p.image} alt="" loading="lazy" onerror={(e) => ((e.currentTarget as HTMLImageElement).style.visibility = "hidden")} /></div>
							<div class="hl-meta">
								<span class="hl-t">{p.title}</span>
								<span class="faint small">{projectYear(p)}</span>
							</div>
							<span class="muted small">{p.type}</span>
						</a>
					{/each}
				</div>
			</section>

			<!-- Writing -->
			<section id="writing">
				<h2 class="hand">Writing</h2>
				<div class="posts">
					{#each data.blogPosts as post}
						<a class="post" href="/blog/{post.slug}">
							<span class="post-thumb" style="background:{thumb(post.title)}">{post.category}</span>
							<span class="post-text">
								<span class="post-t">{post.title}</span>
								<span class="muted">{post.excerpt}</span>
							</span>
							<span class="arrow"><ArrowRight size={14} /></span>
						</a>
					{/each}
				</div>
			</section>

			{#if data.testimonials.length}
				<section id="words">
					<h2 class="hand">Kind words</h2>
					<div class="kw">
						{#each quoteRows as row, r}
							<div class="kw-lane">
								<div class="kw-track" class:rev={r === 1} style="--dur:{36 + r * 8}s">
									{#each [...row, ...row, ...row, ...row] as t, n}
										<figure class="kw-card" aria-hidden={n >= row.length}>
											<blockquote>{t.text}</blockquote>
											<figcaption>
												<span class="kw-av">{initials(t.name)}</span>
												<span class="kw-who"><b>{t.name}</b><small>{t.role}</small></span>
												<ArrowUpRight size={15} class="kw-arrow" />
											</figcaption>
										</figure>
									{/each}
								</div>
							</div>
						{/each}
					</div>
				</section>
			{/if}
		</div>
	</main>

	<SiteFooter
		{profile}
		{light}
		links={[
			{ label: "Home", href: "/" },
			{ label: "Work", href: "#work" },
			{ label: "Blog", href: "/blog" },
			{ label: "Resume", href: profile.resume, external: true },
			{ label: "Portfolio", href: "#portfolio" },
			{ label: "Services", href: "#services" }
		]}
	/>

	<!-- Floating dock -->
	<div class="dock-wrap">
		<nav class="dock" aria-label="Sections">
			{#each sections as s}
				{@const Icon = s.icon}
				<a href="#{s.id}" class:on={active === s.id} aria-label={s.label}>
					<Icon size={16} />
					<span class="dock-label">{s.label}</span>
				</a>
			{/each}
		</nav>
		<a class="dock-mail" href="mailto:{profile.email}" aria-label="Email {profile.name}"><Mail size={16} /></a>
	</div>
</div>

<style>
	.ed {
		/* Warm near-black with off-white text */
		--bg: #0d0d0c;
		--fg: #f0efeb;
		--muted: #8e8d89;
		--faint: #5f5e5a;
		--card: #161615;
		--chip: #1b1b19;
		--line: rgba(240, 239, 235, 0.08);
		--dash: rgba(240, 239, 235, 0.14);
		--foot: #121211;
		position: relative;
		overflow-x: clip;
		min-height: 100vh;
		background: var(--bg);
		color: var(--fg);
		font-family: "Poppins", ui-sans-serif, system-ui, sans-serif;
		font-size: 15px;
		line-height: 1.6;
		transition: background 0.3s, color 0.3s;
		-webkit-font-smoothing: antialiased;
	}
	.ed.light {
		--bg: #f7f6f2;
		--fg: #1b1b19;
		--muted: #6b6a66;
		--faint: #9b9a95;
		--card: #ffffff;
		--chip: #efeee9;
		--line: rgba(0, 0, 0, 0.08);
		--dash: rgba(0, 0, 0, 0.16);
		--foot: #efeee9;
	}
	a {
		color: inherit;
		text-decoration: none;
	}
	button {
		font: inherit;
		color: inherit;
		background: none;
		border: 0;
		cursor: pointer;
	}
	.muted {
		color: var(--muted);
	}
	.col {
		position: relative;
		max-width: 800px;
		margin: 0 auto;
		padding: 40px 16px 0;
	}
	section {
		margin-top: 72px;
		scroll-margin-top: 40px;
	}

	/* hero */
	.hero {
		position: relative;
		margin-top: 0;
	}
	.cover {
		position: relative;
		height: 250px;
		border-radius: 18px;
		overflow: hidden;
		background: var(--card);
		border: 1px solid var(--line);
	}
	.hero-top {
		position: relative;
		margin-top: -80px;
		padding-left: 40px;
		flex-wrap: wrap;
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
	}
	.avatar-wrap {
		display: flex;
		align-items: flex-end;
		gap: 16px;
	}
	.avatar-wrap .avatar {
		margin-right: 4px;
	}
	.avatar {
		width: 140px;
		height: 140px;
		border-radius: 50%;
		object-fit: cover;
		background: #fff;
		border: 5px solid var(--bg);
		box-shadow: 0 0 0 1px var(--line);
	}
	.avail {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 6px 14px 6px 12px;
		border-radius: 999px;
		background: color-mix(in srgb, var(--card) 70%, transparent);
		border: 1px solid var(--line);
		font-size: 13.5px;
		font-weight: 500;
		letter-spacing: 0.01em;
		color: var(--fg);
		margin-bottom: 8px;
		backdrop-filter: blur(8px);
	}
	.avail i {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: #22c55e;
		box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.55);
		animation: ping 2.2s infinite;
	}
	@keyframes ping {
		70% {
			box-shadow: 0 0 0 7px rgba(34, 197, 94, 0);
		}
		100% {
			box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);
		}
	}
	h1 {
		display: flex;
		align-items: center;
		gap: 8px;
		margin: 32px 0 12px;
		font-family: "Geist Variable", ui-sans-serif, system-ui, sans-serif;
		font-weight: 600;
		font-size: 35px;
		line-height: 1.2;
		letter-spacing: -0.03em;
	}
	.meta-id {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		margin-left: 6px;
		padding-left: 12px;
		border-left: 1px solid var(--line);
		font-family: "Poppins", ui-sans-serif, system-ui, sans-serif;
		font-size: 15px;
		font-weight: 400;
		letter-spacing: 0;
		color: var(--muted);
	}
	.flag {
		border-radius: 2.5px;
		box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.12);
	}
	.iam {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		margin: 0;
		font-size: 19px;
		letter-spacing: -0.01em;
	}
	.selbox {
		position: relative;
		/* every role sits in the same grid cell, so the box is as wide as the longest one
		   and the "& Founder of Voquarn" after it never shifts */
		display: inline-grid;
		justify-items: center;
		padding: 0 8px;
		border: 1px solid rgba(59, 130, 246, 0.75);
		overflow: visible;
	}
	.selbox .h {
		position: absolute;
		width: 4px;
		height: 4px;
		background: var(--bg);
		border: 1px solid rgba(59, 130, 246, 0.75);
	}
	.h.tl { top: -2.5px; left: -2.5px; }
	.h.tr { top: -2.5px; right: -2.5px; }
	.h.bl { bottom: -2.5px; left: -2.5px; }
	.h.br { bottom: -2.5px; right: -2.5px; }
	.fixed-role {
		white-space: nowrap;
	}
	.iam b {
		font-weight: 500;
	}
	.selbox > .sizer,
	.selbox > .swap {
		grid-area: 1 / 1;
		white-space: nowrap;
	}
	.sizer {
		visibility: hidden;
	}
	/* "a" / "an" reserves the width of "an" so nothing after it moves */
	.art {
		display: inline-grid;
		justify-items: start;
	}
	.art > span {
		grid-area: 1 / 1;
	}
	.swap {
		display: inline-block;
		animation: swap 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}
	@keyframes swap {
		from {
			opacity: 0;
			transform: translateY(40%);
			filter: blur(3px);
		}
	}
	.lead {
		margin: 20px 0 0;
		max-width: 540px;
		font-size: 15px;
		line-height: 1.7;
		color: var(--muted);
		text-wrap: pretty;
	}
	.socials {
		display: flex;
		gap: 10px;
		align-items: center;
	}
	.socials a {
		width: 38px;
		height: 38px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		border: 1px solid var(--line);
		background: color-mix(in srgb, var(--card) 60%, transparent);
		color: var(--muted);
		transition: color 0.2s, border-color 0.2s, transform 0.2s, background 0.2s;
	}
	.socials a:hover {
		color: var(--fg);
		border-color: color-mix(in srgb, var(--fg) 28%, transparent);
		background: var(--card);
		transform: translateY(-2px);
	}
	/* sponsors */
	.sp-lead {
		margin: -6px 0 22px;
		font-size: 15px;
	}
	.sp-claim {
		color: var(--fg);
		font-weight: 500;
	}
	.sp-claim:hover {
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.sp-row {
		display: flex;
		flex-wrap: wrap;
		gap: 20px;
	}
	.sp-tile {
		position: relative;
		width: 70px;
		height: 70px;
		display: grid;
		place-items: center;
		border-radius: 18px;
		background: #2a2a28;
		border: 1px solid var(--line);
		color: #f0efeb;
		transform: rotate(var(--r));
		transition: transform 0.2s;
	}
	.sp-tile:hover {
		transform: rotate(0deg) translateY(-3px);
	}
	.sp-tile.coffee {
		background: #fde68a;
		color: #92400e;
		border-color: #fbbf24;
	}
	.sp-badge {
		position: absolute;
		top: -9px;
		right: -9px;
		width: 24px;
		height: 24px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: #fff;
		color: #111;
		border: 2px solid var(--bg);
	}
	.sp-badge.orange {
		background: #f97316;
		color: #fff;
	}
	.sp-note {
		margin: 22px 0 0;
		font-size: 13px;
	}
	.status-list {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 22px;
	}
	.venture {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 5px 14px 5px 5px;
		border-radius: 999px;
		background: var(--card);
		border: 1px solid var(--line);
		font-size: 13.5px;
		line-height: 1;
		transition: border-color 0.2s, transform 0.2s;
	}
	a.v-name:hover {
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.v-ic {
		width: 26px;
		height: 26px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: var(--chip);
		border: 1px solid var(--line);
		color: var(--fg);
	}
	.v-role {
		color: var(--muted);
	}
	.v-dot {
		color: var(--faint);
	}
	.v-name {
		color: var(--fg);
		font-weight: 500;
	}

	/* lower sections */
	.lower {
		font-family: "Inter Variable", ui-sans-serif, system-ui, sans-serif;
		font-size: 14px;
		line-height: 1.6;
	}
	.lower section {
		margin-top: 88px;
		scroll-margin-top: 64px;
	}
	.faint {
		color: var(--faint);
	}
	.small {
		font-size: 12px;
	}
	.hand {
		font-family: "Caveat", cursive;
		font-size: 36px;
		font-weight: 400;
		line-height: 1;
		margin: 0 0 22px;
		letter-spacing: 0.01em;
	}

	/* highlights */
	.rail {
		display: flex;
		gap: 12px;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		margin-right: calc(50% - 50vw);
		padding-right: 20px;
		padding-bottom: 6px;
		scrollbar-width: none;
	}
	.rail::-webkit-scrollbar {
		display: none;
	}
	.hl {
		flex: 0 0 230px;
		scroll-snap-align: start;
		display: flex;
		flex-direction: column;
	}
	.shot {
		aspect-ratio: 4 / 3.4;
		border-radius: 14px;
		overflow: hidden;
		background: var(--card);
		border: 1px solid var(--line);
		margin-bottom: 10px;
	}
	.shot img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0.85;
		transition: transform 0.5s, opacity 0.3s;
	}
	.hl:hover .shot img {
		transform: scale(1.04);
		opacity: 1;
	}
	.hl-meta {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}
	.hl-t {
		font-weight: 500;
	}

	/* services */
	.svc-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 10px;
	}
	.svc-label {
		color: var(--muted);
		font-size: 14px;
	}
	.seg {
		display: flex;
		gap: 4px;
	}
	.seg button {
		padding: 3px 10px;
		border-radius: 8px;
		font-size: 13px;
		color: var(--muted);
		transition: background 0.2s, color 0.2s;
	}
	.seg button:hover {
		color: var(--fg);
	}
	.seg button.on {
		background: var(--chip);
		color: var(--fg);
	}
	.tile {
		display: inline-grid;
		place-items: center;
		width: 20px;
		height: 20px;
		border-radius: 6px;
		background: var(--chip);
		border: 1px solid var(--line);
		color: var(--fg);
		flex: none;
	}
	.tile.big {
		width: 34px;
		height: 34px;
		border-radius: 9px;
	}
	.svc-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 24px;
		padding: 8px 0;
		font-size: 15px;
		transition: opacity 0.2s;
	}
	.svc-rows:has(.svc-row:hover) .svc-row:not(:hover) {
		opacity: 0.45;
	}
	.svc-name {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		color: var(--fg);
	}
	.svc-desc {
		display: inline-flex;
		align-items: center;
		color: var(--muted);
		text-align: right;
	}
	.live {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: #22c55e;
		box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
		margin-right: 9px;
		flex: none;
	}
	.svc-feats {
		padding: 0 0 10px 32px;
	}
	.svc-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 12px;
	}
	.svc-card {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 8px;
		padding: 16px;
		border-radius: 14px;
		background: var(--card);
		border: 1px solid var(--line);
		transition: border-color 0.2s, transform 0.2s;
	}
	.svc-card:hover {
		border-color: color-mix(in srgb, var(--fg) 22%, transparent);
		transform: translateY(-2px);
	}
	.svc-card b {
		font-weight: 500;
		font-size: 15px;
	}
	.svc-card .muted {
		font-size: 13.5px;
	}
	.arrow {
		flex: none;
		width: 30px;
		height: 30px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		border: 1px solid var(--line);
		color: var(--muted);
		transition: color 0.2s, transform 0.2s;
	}
	.post:hover .arrow {
		color: var(--fg);
		transform: translateX(2px);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.chip {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 3px 9px;
		border-radius: 999px;
		background: color-mix(in srgb, var(--fg) 6%, transparent);
		color: var(--muted);
		font-size: 12px;
	}

	/* work timeline */
	.timeline {
		list-style: none;
		margin: 0;
		padding: 0 0 0 24px;
		position: relative;
	}
	.timeline::before {
		content: "";
		position: absolute;
		left: 4px;
		top: 8px;
		bottom: 8px;
		border-left: 1px dashed var(--dash);
	}
	.timeline li {
		position: relative;
		padding-bottom: 28px;
	}
	.node {
		position: absolute;
		left: -24px;
		top: 6px;
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--bg);
		border: 1px solid var(--faint);
	}
	li.current .node {
		background: #34d399;
		border-color: #34d399;
		box-shadow: 0 0 0 3px color-mix(in srgb, #34d399 25%, transparent);
	}
	.tl-head {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.co {
		font-weight: 500;
	}
	.badge {
		font-size: 11px;
		padding: 1px 7px;
		border-radius: 999px;
		border: 1px solid var(--line);
		color: var(--muted);
	}
	.period {
		margin-left: auto;
		font-size: 11.5px;
		color: var(--faint);
		font-variant-numeric: tabular-nums;
	}
	.period.green {
		color: #34d399;
	}
	.tl-role {
		color: var(--fg);
		opacity: 0.85;
	}
	.timeline p {
		margin: 6px 0 0;
		max-width: 460px;
	}

	.tl-toggle {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 0;
		text-align: left;
	}
	.chev {
		display: grid;
		place-items: center;
		color: var(--muted);
		transition: transform 0.25s, color 0.2s;
	}
	.tl-toggle:hover .chev {
		color: var(--fg);
	}
	.chev.up {
		transform: rotate(180deg);
	}
	.tl-more {
		overflow: hidden;
	}
	.tl-label {
		margin: 16px 0 10px;
		font-weight: 600;
		font-size: 13.5px;
	}
	.tl-tech {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
	.tl-tile {
		width: 46px;
		height: 46px;
		display: grid;
		place-items: center;
		border-radius: 10px;
		background: var(--card);
		border: 1px solid var(--line);
		font-size: 11px;
		font-weight: 600;
		text-transform: uppercase;
		color: var(--muted);
	}
	.tl-tile img {
		width: 24px;
		height: 24px;
	}
	.tl-tile img.inv {
		filter: invert(1);
	}
	.tl-did {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.tl-did li {
		position: relative;
		padding: 0 0 8px 16px;
		color: var(--muted);
	}
	.tl-did li::before {
		content: "•";
		position: absolute;
		left: 2px;
	}

	/* skills */
	.sk-marquee {
		display: flex;
		flex-direction: column;
		/* the edge fade masks everything outside this box, so the box itself
		   reaches up far enough to hold the hover label above the first row */
		margin-top: -32px;
		mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);
		-webkit-mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);
	}
	.sk-lane {
		overflow: hidden;
		padding: 34px 0 4px;
	}
	.sk-lane + .sk-lane {
		margin-top: -26px;
	}
	.sk-track {
		display: flex;
		gap: 10px;
		width: max-content;
		animation: sk-scroll var(--dur) linear infinite;
	}
	.sk-track.rev {
		animation-direction: reverse;
	}
	.sk-lane:hover .sk-track {
		animation-play-state: paused;
	}
	@keyframes sk-scroll {
		to {
			transform: translateX(calc(-50% - 5px));
		}
	}
	.sk-pill {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 8px 14px;
		border-radius: 12px;
		background: var(--card);
		border: 1px solid var(--line);
		color: var(--muted);
		font-size: 13.5px;
		white-space: nowrap;
		cursor: default;
		transition: transform 0.2s, color 0.2s, border-color 0.2s;
	}
	.sk-pill img {
		width: 17px;
		height: 17px;
	}
	.sk-pill img.inv {
		filter: invert(1);
	}
	.sk-pill:hover {
		color: var(--fg);
		border-color: color-mix(in srgb, var(--fg) 28%, transparent);
		transform: translateY(-3px);
	}
	.sk-pill::after {
		content: attr(data-cat);
		position: absolute;
		bottom: calc(100% + 8px);
		left: 50%;
		transform: translate(-50%, 4px);
		padding: 2px 8px;
		border-radius: 6px;
		background: var(--fg);
		color: var(--bg);
		font-size: 11px;
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.15s, transform 0.15s;
	}
	.sk-pill:hover::after {
		opacity: 1;
		transform: translate(-50%, 0);
	}

	/* writing */
	.posts {
		border-top: 1px dashed var(--dash);
	}
	.post {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 14px 0;
		border-bottom: 1px dashed var(--dash);
	}
	.post-thumb {
		flex: none;
		width: 72px;
		height: 50px;
		border-radius: 8px;
		display: grid;
		place-items: center;
		font-size: 10px;
		color: rgba(255, 255, 255, 0.7);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		border: 1px solid var(--line);
	}
	.post-text {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
	.post-t {
		font-weight: 500;
	}
	.post-text .muted {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
		font-size: 13px;
	}

	/* testimonials */
	.kw {
		display: flex;
		flex-direction: column;
		border-top: 1px dashed var(--dash);
		border-bottom: 1px dashed var(--dash);
		mask-image: linear-gradient(to right, transparent, #000 14%, #000 86%, transparent);
		-webkit-mask-image: linear-gradient(to right, transparent, #000 14%, #000 86%, transparent);
	}
	.kw-lane {
		overflow: hidden;
	}
	.kw-track {
		display: flex;
		width: max-content;
		animation: kw-scroll var(--dur) linear infinite;
	}
	.kw-track.rev {
		animation-direction: reverse;
	}
	.kw:hover .kw-track {
		animation-play-state: paused;
	}
	@keyframes kw-scroll {
		to {
			transform: translateX(-50%);
		}
	}
	.kw-card {
		width: 330px;
		margin: 0;
		padding: 26px 28px 22px;
		border-right: 1px dashed var(--dash);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 28px;
		transition: background 0.2s;
	}
	.kw-card:hover {
		background: color-mix(in srgb, var(--fg) 3%, transparent);
	}
	.kw-card blockquote {
		margin: 0;
		font-size: 15.5px;
		line-height: 1.6;
		color: color-mix(in srgb, var(--fg) 80%, transparent);
	}
	.kw-card figcaption {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	.kw-av {
		width: 38px;
		height: 38px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: #f0efeb;
		color: #111;
		font-size: 12px;
		font-weight: 600;
		flex: none;
	}
	.kw-who {
		display: flex;
		flex-direction: column;
		line-height: 1.3;
		flex: 1;
		min-width: 0;
	}
	.kw-who b {
		font-weight: 600;
		font-size: 15px;
		color: var(--fg);
	}
	.kw-who small {
		font-family: ui-monospace, "SF Mono", Menlo, monospace;
		font-size: 11.5px;
		color: var(--muted);
	}
	.kw-card :global(.kw-arrow) {
		color: var(--faint);
		flex: none;
	}

	/* dock */
	.dock-wrap {
		position: fixed;
		left: 50%;
		bottom: 20px;
		transform: translateX(-50%);
		display: flex;
		gap: 10px;
		/* line up with the content column edges */
		width: min(768px, calc(100vw - 32px));
		justify-content: space-between;
		pointer-events: none;
		z-index: 40;
	}
	.dock,
	.dock-mail {
		pointer-events: auto;
		background: color-mix(in srgb, var(--card) 85%, transparent);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		border: 1px solid var(--line);
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
	}
	.dock {
		display: flex;
		gap: 2px;
		padding: 5px;
		border-radius: 999px;
	}
	.dock a {
		display: flex;
		align-items: center;
		gap: 0;
		height: 36px;
		padding: 0 10px;
		border-radius: 999px;
		color: var(--muted);
		transition: background 0.25s, color 0.25s, gap 0.25s;
	}
	.dock a:hover {
		color: var(--fg);
	}
	.dock a.on {
		background: color-mix(in srgb, var(--fg) 8%, transparent);
		color: var(--fg);
		gap: 8px;
		padding: 0 14px;
	}
	.dock-label {
		max-width: 0;
		overflow: hidden;
		white-space: nowrap;
		font-size: 13px;
		transition: max-width 0.3s;
	}
	.dock a.on .dock-label {
		max-width: 90px;
	}
	.dock-mail {
		width: 46px;
		height: 46px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		color: var(--fg);
	}

	.hero-right {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 4px;
	}
	.hire-pill {
		position: absolute;
		right: calc(100% + 14px);
		top: 54px;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		transform: rotate(-6deg);
	}
	.hire-pill .avail {
		margin-bottom: 0;
		white-space: nowrap;
	}
	.hire-arrow {
		margin: 2px 6px 0 0;
		color: var(--muted);
	}
	.mode-btn {
		/* pinned to the top-right corner of the screen */
		position: fixed;
		top: 18px;
		right: 18px;
		z-index: 45;
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		width: 40px;
		height: 40px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		border: 1px solid var(--line);
		background: var(--card);
		color: var(--muted);
	}
	.mode-btn:hover {
		color: var(--fg);
	}

	@media (max-width: 1180px) {
		/* no room beside the column: the pill sits in the flow, without the arrow */
		.hire-pill {
			position: static;
			order: 3;
			width: 100%;
			flex-direction: row;
			transform: none;
			margin-top: 18px;
			/* line up with the name, not the indented photo */
			margin-left: -40px;
		}
		.hire-arrow {
			display: none;
		}
	}
	@media (max-width: 620px) {
		.col {
			padding-top: 16px;
		}
		.cover {
			height: 150px;
		}
		.hire-pill {
			margin-left: -14px;
		}
		.hero-top {
			margin-top: -48px;
			padding-left: 14px;
			gap: 10px;
		}
		.avatar {
			width: 96px;
			height: 96px;
			border-width: 4px;
		}
		/* socials stay beside the photo like on desktop, just smaller */
		.hero-right {
			gap: 6px;
			margin-bottom: 2px;
		}
		.hero-right a {
			width: 30px;
			height: 30px;
		}
		.hero-right a :global(svg) {
			width: 14px;
			height: 14px;
		}
		/* intro text centred on phones */
		h1,
		.iam,
		.status-list {
			justify-content: center;
		}
		.iam {
			text-align: center;
		}
		.lead {
			text-align: center;
			margin-left: auto;
			margin-right: auto;
		}
		.hire-pill {
			justify-content: center;
		}
		/* sponsors centred */
		#sponsors {
			text-align: center;
		}
		.sp-row {
			justify-content: center;
		}
		.iam {
			font-size: 17px;
		}
		.venture {
			font-size: 12.5px;
			white-space: nowrap;
		}
		h1 {
			font-size: 30px;
		}
		.svc-row {
			flex-direction: column;
			align-items: flex-start;
			gap: 2px;
		}
		.svc-desc {
			padding-left: 32px;
			text-align: left;
			font-size: 13.5px;
		}
		.svc-grid {
			grid-template-columns: 1fr;
		}
		.dock a.on .dock-label {
			max-width: 0;
		}
		.dock a.on {
			gap: 0;
			padding: 0 10px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.swap,
		.avail i,
		.sk-track,
		.kw-track {
			animation: none;
		}
	}
</style>
