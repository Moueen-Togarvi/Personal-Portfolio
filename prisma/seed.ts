import { PrismaClient } from '@prisma/client'
import {
    profile,
    skills,
    services,
    blogPosts,
    projects,
    testimonials
} from '../src/lib/content/data'

const prisma = new PrismaClient()
const slugId = (s: string) => s.toLowerCase().replace(/ /g, '-')

async function main() {
    console.log('Start seeding...')

    await prisma.profile.upsert({
        where: { id: 'singleton' },
        update: profile,
        create: { id: 'singleton', ...profile }
    })

    for (const s of skills) {
        await prisma.skill.upsert({
            where: { id: s.name.toLowerCase() },
            update: s,
            create: { id: s.name.toLowerCase(), ...s }
        })
    }

    // replace the whole list so removed services disappear too
    await prisma.service.deleteMany()
    for (const s of services) {
        await prisma.service.upsert({
            where: { id: slugId(s.title) },
            update: s,
            create: { id: slugId(s.title), ...s }
        })
    }

    await prisma.blogPost.deleteMany()
    for (const p of blogPosts) {
        await prisma.blogPost.upsert({
            where: { slug: p.slug },
            update: p,
            create: p
        })
    }

    for (const p of projects) {
        await prisma.project.upsert({
            where: { id: slugId(p.title) },
            update: p,
            create: { id: slugId(p.title), ...p }
        })
    }

    for (const t of testimonials) {
        // rating is an Int column
        const row = { ...t, rating: Math.round(t.rating) }
        await prisma.testimonial.upsert({
            where: { id: slugId(t.name) },
            update: row,
            create: { id: slugId(t.name), ...row }
        })
    }

    console.log('Seeding finished.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
