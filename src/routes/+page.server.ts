import { prisma } from '$lib/server/prisma';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    try {
        const [profile, services, projects, rawBlogPosts, skills, testimonials, heroPhrases, specialties, servicePhrases] = await Promise.all([
            prisma.profile.findUnique({
                where: { id: 'singleton' },
                select: {
                    name: true,
                    authorRole: true,
                    experience: true,
                    timezone: true,
                    email: true,
                    location: true,
                    resume: true
                }
            }),
            prisma.service.findMany({
                orderBy: { order: 'asc' },
                select: {
                    title: true,
                    description: true,
                    features: true,
                    image: true
                }
            }),
            prisma.project.findMany({
                orderBy: { createdAt: 'desc' },
                take: 6,
                select: {
                    title: true,
                    description: true,
                    image: true,
                    tags: true,
                    link: true,
                    github: true
                }
            }),
            prisma.blogPost.findMany({
                orderBy: { createdAt: 'desc' },
                take: 3,
                select: {
                    title: true,
                    slug: true,
                    excerpt: true,
                    createdAt: true,
                    authorName: true,
                    authorRole: true,
                    authorAvatar: true,
                    date: true,
                    category: true,
                    tags: true
                }
            }),
            prisma.skill.findMany({
                orderBy: { order: 'asc' },
                select: {
                    name: true,
                    icon: true,
                    years: true,
                    invertIcon: true
                }
            }),
            prisma.testimonial.findMany({
                orderBy: { order: 'asc' },
                select: {
                    name: true,
                    role: true,
                    image: true,
                    text: true
                }
            }),
            prisma.herosection.findMany({ orderBy: { order: 'asc' } }),
            prisma.navbar.findMany({ orderBy: { order: 'asc' } }),
            prisma.servicePhrase.findMany({ orderBy: { order: 'asc' } })
        ]);

        const blogPosts = rawBlogPosts.map(post => ({
            ...post,
            readTime: '5 min read'
        }));

        return {
            profile,
            services,
            projects,
            blogPosts,
            skills,
            testimonials,
            heroPhrases,
            specialties,
            servicePhrases
        };
    } catch (e) {
        console.error("Critical DB or Prisma Error:", e);
        // Return dummy data that matches the schema so components don't crash
        return {
            profile: null,
            services: [],
            projects: [],
            blogPosts: [],
            skills: [],
            testimonials: [],
            heroPhrases: [{ text: "Digital Excellence." }, { text: "Scalable Systems." }],
            specialties: [{ title: "Architect", subtitle: "Systems" }],
            servicePhrases: [{ text: "Full Stack" }]
        };
    }
};
