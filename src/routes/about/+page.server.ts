import { prisma } from '$lib/server/prisma';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    const [profile, skills] = await Promise.all([
        prisma.profile.findUnique({ where: { id: 'singleton' } }),
        prisma.skill.findMany({ orderBy: { order: 'asc' } })
    ]);

    return {
        profile,
        skills
    };
};
