import { prisma } from '$lib/server/prisma';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    try {
        const [profile, skills, testimonials, headlineWords, specialties, blogPosts] = await Promise.all([
            prisma.profile.findUnique({ where: { id: 'singleton' } }),
            prisma.skill.findMany({ orderBy: { order: 'asc' } }),
            prisma.testimonial.findMany({ orderBy: { order: 'asc' } }),
            prisma.headlineWord.findMany({ orderBy: { order: 'asc' } }),
            prisma.specialty.findMany({ orderBy: { order: 'asc' } }),
            prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' }, take: 3 })
        ]);

        return {
            profile,
            skills: skills || [],
            testimonials: testimonials || [],
            headlineWords: headlineWords || [],
            specialties: specialties || [],
            blogPosts: blogPosts || []
        };
    } catch (e) {
        console.error("About Page Load Error:", e);
        return {
            profile: null,
            skills: [],
            testimonials: [],
            headlineWords: [{ text: "Digital Worlds" }, { text: "Premium Systems" }],
            specialties: []
        };
    }
};
