import { prisma } from '$lib/server/prisma';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    const posts = await prisma.blogPost.findMany({
        orderBy: { date: 'desc' }
    });

    return {
        posts
    };
};
