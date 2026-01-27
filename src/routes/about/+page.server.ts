import { prisma } from '$lib/server/prisma';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    const [profile, skills, testimonials, headlineWords, specialties] = await Promise.all([
        prisma.profile.findUnique({ where: { id: 'singleton' } }),
        prisma.skill.findMany({ orderBy: { order: 'asc' } }),
        prisma.testimonial.findMany({ orderBy: { order: 'asc' } }),
        prisma.headlineWord.findMany({ orderBy: { order: 'asc' } }),
        prisma.specialty.findMany({ orderBy: { order: 'asc' } })
    ]);

    return {
        profile,
        skills,
        testimonials,
        headlineWords,
        specialties
    };
};
