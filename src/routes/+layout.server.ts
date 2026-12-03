import { env } from '$env/dynamic/private';
import { prisma } from '$lib/server/prisma';
import * as content from '$lib/content/data';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async () => {
    const fallback = { profile: content.profile };
    if (!env.DATABASE_URL) return fallback;

    try {
        const profile = await prisma.profile.findUnique({ where: { id: 'singleton' } });
        return { profile: profile ?? fallback.profile };
    } catch (e) {
        console.error("Layout Load Error:", e);
        return fallback;
    }
};
