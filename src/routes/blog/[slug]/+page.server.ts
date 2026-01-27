import { prisma } from '$lib/server/prisma';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
    const post = await prisma.blogPost.findUnique({
        where: { slug: params.slug }
    });

    if (!post) {
        throw error(404, 'Post not found');
    }

    // Fetch next post for the "Read Next" section
    const nextPost = await prisma.blogPost.findFirst({
        where: {
            slug: { not: params.slug },
            category: post.category
        },
        orderBy: { date: 'desc' }
    }) || await prisma.blogPost.findFirst({
        where: { slug: { not: params.slug } },
        orderBy: { date: 'desc' }
    });

    return {
        post,
        nextPost
    };
};
