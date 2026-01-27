import { prisma } from '$lib/server/prisma';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    const [profile, services, projects, blogPosts, skills, testimonials, heroPhrases, specialties, servicePhrases] = await Promise.all([
        prisma.profile.findUnique({ where: { id: 'singleton' } }),
        prisma.service.findMany({ orderBy: { order: 'asc' } }),
        prisma.project.findMany({ orderBy: { createdAt: 'desc' }, take: 6 }),
        prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' }, take: 3 }),
        prisma.skill.findMany({ orderBy: { order: 'asc' } }),
        prisma.testimonial.findMany({ orderBy: { order: 'asc' } }),
        prisma.heroPhrase.findMany({ orderBy: { order: 'asc' } }),
        prisma.specialty.findMany({ orderBy: { order: 'asc' } }),
        prisma.servicePhrase.findMany({ orderBy: { order: 'asc' } })
    ]);

    return {
        profile,
        services,
        projects,
        blogPosts,
        skills,
        testimonials,
        heroPhrases,
        specialties,
        servicePhrases
    };
};
