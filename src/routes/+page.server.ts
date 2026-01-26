import { prisma } from '$lib/server/prisma';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    const [profile, services] = await Promise.all([
        prisma.profile.findUnique({ where: { id: 'singleton' } }),
        prisma.service.findMany({ orderBy: { order: 'asc' } })
    ]);

    return {
        profile,
        services
    };
};
