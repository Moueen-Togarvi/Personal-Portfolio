import { getPosts } from '$lib/server/portfolio';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const posts = await getPosts();
	return {
		// the list page only needs a preview, not every post's full HTML
		posts: posts.map(({ content: body, ...p }) => ({
			...p,
			readTime: `${Math.max(1, Math.ceil(body.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200))} min read`
		}))
	};
};
