import { prisma } from '$lib/server/prisma';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async () => {
    const profile = await prisma.profile.findUnique({
        where: { id: 'singleton' }
    });

    return {
        profile
    };
};
