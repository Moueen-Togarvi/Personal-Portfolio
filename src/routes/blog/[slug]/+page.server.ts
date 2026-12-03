import { error } from '@sveltejs/kit';
import { getPost } from '$lib/server/portfolio';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const found = await getPost(params.slug);
	if (!found) error(404, 'Post not found');

	const words = found.post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
	return {
		post: { ...found.post, readTime: `${Math.max(1, Math.ceil(words / 200))} min read` },
		next: found.next ? { title: found.next.title, slug: found.next.slug, excerpt: found.next.excerpt } : null
	};
};
