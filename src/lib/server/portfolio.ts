import { env } from '$env/dynamic/private';
import { prisma } from '$lib/server/prisma';
import * as content from '$lib/content/data';
import { getContributions, githubUsername } from '$lib/server/github';

function fallback() {
	return {
		profile: content.profile,
		services: content.services,
		projects: content.projects,
		blogPosts: content.blogPosts.map(({ content: _c, ...p }) => ({ ...p, createdAt: new Date() })),
		skills: content.skills,
		// rating is a whole number of stars in the database too
		testimonials: content.testimonials.map((t) => ({ ...t, rating: Math.round(t.rating) })),
		heroPhrases: content.heroPhrases.map((text) => ({ text })),
		specialties: content.specialties,
		servicePhrases: content.servicePhrases.map((text) => ({ text }))
	};
}

export type PortfolioData = ReturnType<typeof fallback>;

async function fromDatabase(): Promise<PortfolioData> {
	const [profile, services, projects, blogPosts, skills, testimonials, heroPhrases, specialties, servicePhrases] =
		await Promise.all([
			prisma.profile.findUnique({ where: { id: 'singleton' } }),
			prisma.service.findMany({ orderBy: { order: 'asc' } }),
			prisma.project.findMany({ orderBy: { createdAt: 'desc' } }),
			prisma.blogPost.findMany({
				orderBy: { createdAt: 'desc' },
				omit: { content: true }
			}),
			prisma.skill.findMany({ orderBy: { order: 'asc' } }),
			prisma.testimonial.findMany({ orderBy: { order: 'asc' } }),
			prisma.herosection.findMany({ orderBy: { order: 'asc' } }),
			prisma.navbar.findMany({ orderBy: { order: 'asc' } }),
			prisma.servicePhrase.findMany({ orderBy: { order: 'asc' } })
		]);

	const fb = fallback();
	return {
		profile: profile ?? fb.profile,
		services: services.length ? services : fb.services,
		projects: projects.length ? projects : fb.projects,
		blogPosts: blogPosts.length ? blogPosts : fb.blogPosts,
		skills: skills.length ? skills : fb.skills,
		testimonials: testimonials.length ? testimonials : fb.testimonials,
		heroPhrases: heroPhrases.length ? heroPhrases : fb.heroPhrases,
		specialties: specialties.length ? specialties : fb.specialties,
		servicePhrases: servicePhrases.length ? servicePhrases : fb.servicePhrases
	} as PortfolioData;
}

/** Everything the home page needs, from the database when it is reachable, otherwise from src/lib/content/data.ts. */
export async function getPortfolio() {
	let data: PortfolioData;
	if (!env.DATABASE_URL) {
		data = fallback();
	} else {
		try {
			data = await fromDatabase();
		} catch (e) {
			console.error('Portfolio DB load failed, using bundled content:', e);
			data = fallback();
		}
	}

	return {
		...data,
		experience: content.experience,
		venture: content.venture,
		age: content.age,
		heroIntro: content.heroIntro,
		heroFixedRole: content.heroFixedRole,
		extraSocials: content.extraSocials,
		sponsorLinks: content.sponsorLinks,
		heroRoles: content.heroRoles,
		// Not awaited: GitHub can take several seconds, so the page streams it in after first paint
		contributions: getContributions(githubUsername(data.profile.github))
	};
}

/* ---------- Blog ---------- */

type Post = (typeof content.blogPosts)[number] & { createdAt?: Date };

/** All posts, newest first, with their full content. */
export async function getPosts(): Promise<Post[]> {
	if (env.DATABASE_URL) {
		try {
			const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' } });
			if (posts.length) return posts;
		} catch (e) {
			console.error('Blog DB load failed, using bundled posts:', e);
		}
	}
	return content.blogPosts;
}

export async function getPost(slug: string) {
	const posts = await getPosts();
	const index = posts.findIndex((p) => p.slug === slug);
	if (index === -1) return null;
	const post = posts[index];
	const others = posts.filter((p) => p.slug !== slug);
	const next = others.find((p) => p.category === post.category) ?? others[0] ?? null;
	return { post, next };
}
