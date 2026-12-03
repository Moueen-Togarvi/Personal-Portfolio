import { env } from '$env/dynamic/private';
import { prisma } from '$lib/server/prisma';
import * as content from '$lib/content/data';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async () => {
    const fallback = { profile: content.profile, specialties: content.specialties };
    if (!env.DATABASE_URL) return fallback;

    try {
        const [profile, specialties] = await Promise.all([
            prisma.profile.findUnique({ where: { id: 'singleton' } }),
            prisma.navbar.findMany({ orderBy: { order: 'asc' } })
        ]);

        return {
            profile: profile ?? fallback.profile,
            specialties: specialties.length ? specialties : fallback.specialties
        };
    } catch (e) {
        console.error("Layout Load Error:", e);
        return fallback;
    }
};
