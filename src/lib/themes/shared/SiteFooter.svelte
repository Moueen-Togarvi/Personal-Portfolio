<script lang="ts">
	import "@fontsource-variable/hanken-grotesk";
	import BrandIcon from "./BrandIcon.svelte";

	type Link = { label: string; href: string; external?: boolean };
	type Profile = { name: string; email: string; resume: string; twitter: string; linkedin: string; github: string };

	let {
		profile,
		light = false,
		links
	}: {
		profile: Profile;
		light?: boolean;
		/** Navigate links; defaults to the section ids used by the Editorial theme */
		links?: Link[];
	} = $props();

	const nav = $derived(
		links ?? [
			{ label: "Home", href: "/" },
			{ label: "Work", href: "#experience" },
			{ label: "Blog", href: "/blog" },
			{ label: "Resume", href: profile.resume, external: true },
			{ label: "Projects", href: "#projects" },
			{ label: "Services", href: "#services" }
		]
	);
	const year = new Date().getFullYear();
</script>

<div class="sf" class:light>
	<section class="cta-box">
		<p>Interested in working together or have questions? Let’s jump on a quick call.</p>
		<a class="book" href="mailto:{profile.email}?subject=Let's%20talk">
			<img src="/avatar.webp" alt="" width="20" height="20" />
			Book a Free Call
		</a>
	</section>

	<footer>
		<div class="foot-cols">
			<div>
				<div class="foot-h">Navigate</div>
				<div class="foot-links">
					{#each nav as l}
						<a href={l.href} target={l.external ? "_blank" : undefined} rel={l.external ? "noopener" : undefined}>{l.label}</a>
					{/each}
				</div>
			</div>
			<div>
				<div class="foot-h">Connect</div>
				<div class="foot-icons">
					<a href={profile.twitter} target="_blank" rel="noopener" aria-label="X"><BrandIcon name="x" size={14} /></a>
					<a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><BrandIcon name="linkedin" size={14} /></a>
					<a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><BrandIcon name="github" size={14} /></a>
					<a href="mailto:{profile.email}" aria-label="Email"><BrandIcon name="mail" size={15} /></a>
				</div>
			</div>
		</div>
		<div class="copy">© {year} {profile.name}. All rights reserved.</div>
	</footer>
</div>

<style>
	.sf {
		--fg: #f0efeb;
		--bg: #0d0d0c;
		--muted: #8e8d89;
		--line: rgba(240, 239, 235, 0.1);
		--chip: #1b1b19;
		position: relative;
		max-width: 768px;
		margin: 72px auto 0;
		padding: 0 16px 120px;
		color: var(--fg);
		font-family: "Hanken Grotesk Variable", ui-sans-serif, system-ui, sans-serif;
		font-size: 16px;
		line-height: 1.6;
	}
	.sf.light {
		--fg: #1b1b19;
		--bg: #f7f6f2;
		--muted: #6b6a66;
		--line: rgba(0, 0, 0, 0.1);
		--chip: #efeee9;
	}
	a {
		color: inherit;
		text-decoration: none;
	}

	/* cta */
	.cta-box {
		text-align: center;
		border: 1px solid var(--line);
		border-radius: 18px;
		padding: 48px 24px;
		background: radial-gradient(ellipse at top, color-mix(in srgb, var(--fg) 6%, transparent), transparent 70%);
	}
	.cta-box p {
		font-size: 20px;
		font-weight: 600;
		max-width: 460px;
		margin: 0 auto 18px;
		line-height: 1.4;
	}
	.book {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 6px 14px 6px 8px;
		border-radius: 10px;
		background: var(--chip);
		border: 1px solid var(--line);
		font-weight: 600;
		font-size: 14px;
		transition: background 0.2s, color 0.2s;
	}
	.book img {
		width: 20px;
		height: 20px;
		border-radius: 50%;
	}
	.book:hover {
		background: var(--fg);
		color: var(--bg);
	}

	/* footer */
	footer {
		margin-top: 72px;
		border-top: 1px solid var(--line);
		padding-top: 32px;
	}
	.foot-cols {
		display: flex;
		justify-content: space-between;
		gap: 32px;
		padding-bottom: 32px;
		border-bottom: 1px solid var(--line);
	}
	.foot-h {
		font-size: 12px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--muted);
		margin-bottom: 12px;
	}
	.foot-links {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
		font-size: 14px;
		color: var(--muted);
	}
	.foot-links a:hover {
		color: var(--fg);
	}
	.foot-icons {
		display: flex;
		gap: 8px;
	}
	.foot-icons a {
		width: 36px;
		height: 36px;
		display: grid;
		place-items: center;
		border-radius: 10px;
		border: 1px solid var(--line);
		color: var(--muted);
	}
	.foot-icons a:hover {
		color: var(--fg);
	}
	.copy {
		padding-top: 24px;
		font-size: 14px;
		color: var(--muted);
	}

	@media (max-width: 600px) {
		/* everything centred on phones */
		.foot-cols {
			flex-direction: column;
			align-items: center;
			text-align: center;
		}
		.foot-links,
		.foot-icons {
			justify-content: center;
		}
		.copy {
			text-align: center;
		}
	}
</style>
