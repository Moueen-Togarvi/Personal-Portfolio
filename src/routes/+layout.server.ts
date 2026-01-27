import { prisma } from '$lib/server/prisma';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async () => {
    try {
        const [profile, specialties] = await Promise.all([
            prisma.profile.findUnique({ where: { id: 'singleton' } }),
            prisma.specialty.findMany({ orderBy: { order: 'asc' } })
        ]);

        return {
            profile,
            specialties: specialties || []
        };
    } catch (e) {
        console.error("Layout Load Error:", e);
        return {
            profile: {
                name: "Moueen Togarvi",
                authorRole: "Full Stack Engineer",
                email: "moueenuddintogarvi41@gmail.com",
                timezone: "Asia/Karachi"
            },
            specialties: []
        };
    }
};
