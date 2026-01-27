import { prisma } from '$lib/server/prisma';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async () => {
    const [profile, specialties] = await Promise.all([
        prisma.profile.findUnique({ where: { id: 'singleton' } }),
        prisma.specialty.findMany({ orderBy: { order: 'asc' } })
    ]);

    return {
        profile,
        specialties
    };
};
