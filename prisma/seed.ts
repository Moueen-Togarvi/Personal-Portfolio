import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Start seeding...')

    // Seed Profile
    const profile = {
        name: "Moueen Togarvi",
        whoIs: "A visionary Systems Architect and Full Stack Engineer dedicated to bridging the gap between high-performance backends and premium, intuitive user interfaces.",
        bio: "I specialize in architecting scalable digital ecosystems. From designing robust PostgreSQL schemas with Prisma to crafting fluid, high-fidelity interfaces in SvelteKit, my work is defined by a commitment to technical excellence and aesthetic precision. I believe that every line of code should contribute to a seamless, meaningful human experience.",
        experience: "5+ Years",
        email: "moueen@example.com",
        resume: "/resume.pdf",
        github: "https://github.com/moueen",
        linkedin: "https://linkedin.com/in/moueen",
        twitter: "https://twitter.com/moueen",
        location: "Global / Remote",
        timezone: "GMT+5:30"
    }

    await prisma.profile.upsert({
        where: { id: 'singleton' },
        update: profile,
        create: { id: 'singleton', ...profile }
    })

    // Seed Skills
    const skills = [
        { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", years: "4+ Years", category: "Systems", invertIcon: false, bg: "rgba(51, 103, 145, 0.1)", border: "rgba(51, 103, 145, 0.2)", text: "#336791", order: 1 },
        { name: "Prisma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg", years: "3+ Years", category: "Systems", invertIcon: true, bg: "rgba(255, 255, 255, 0.05)", border: "rgba(255, 255, 255, 0.1)", text: "#FFF", order: 2 },
        { name: "SvelteKit", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg", years: "3+ Years", category: "Frontend", invertIcon: false, bg: "rgba(255, 62, 0, 0.1)", border: "rgba(255, 62, 0, 0.2)", text: "#FF3E00", order: 3 },
        { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", years: "5+ Years", category: "Language", invertIcon: false, bg: "rgba(49, 120, 198, 0.1)", border: "rgba(49, 120, 198, 0.2)", text: "#3178C6", order: 4 },
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", years: "5+ Years", category: "Systems", invertIcon: false, bg: "rgba(51, 153, 51, 0.1)", border: "rgba(51, 153, 51, 0.2)", text: "#339933", order: 5 },
        { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", years: "4+ Years", category: "Frontend", invertIcon: false, bg: "rgba(56, 189, 248, 0.1)", border: "rgba(56, 189, 248, 0.2)", text: "#38BDF8", order: 6 }
    ]

    for (const s of skills) {
        await prisma.skill.upsert({
            where: { id: s.name.toLowerCase() },
            update: s,
            create: { id: s.name.toLowerCase(), ...s }
        })
    }

    // Seed Services
    const services = [
        {
            title: "Systems Architecture",
            description: "Designing scalable, high-availability backend infrastructures using PostgreSQL, Redis, and modern microservices patterns.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
            features: ["Database Optimization", "API Design", "Cloud Infrastructure", "Security Audits"],
            order: 1
        },
        {
            title: "Full Stack Development",
            description: "Building end-to-end web applications with SvelteKit, TypeScript, and Prisma, ensuring seamless data flow and premium UI/UX.",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
            features: ["Interactive UIs", "Real-time Systems", "E-commerce Integration", "Performance Tuning"],
            order: 2
        }
    ]

    for (const s of services) {
        await prisma.service.upsert({
            where: { id: s.title.toLowerCase().replace(/ /g, '-') },
            update: s,
            create: { id: s.title.toLowerCase().replace(/ /g, '-'), ...s }
        })
    }

    // Seed Blog Posts
    const blogPosts = [
        {
            title: "Architecting the Future of SvelteKit",
            slug: "sveltekit-future",
            excerpt: "Exploring the next generation of web performance and developer experience with modern primitives like runes and advanced hydration strategies.",
            content: `
          <p>The web is evolving at an unprecedented pace, and SvelteKit remains at the forefront of this transformation. As we look towards the future, the focus shifts from simple reactivity to holistic system architecture.</p>
          
          <h2>The Dawn of Runes</h2>
          <p>Runes represent a fundamental shift in how we think about state in Svelte. By moving away from compiler-driven reactivity to explicit, fine-grained signals, we unlock new levels of performance and predictability.</p>
          
          <div class="code-block">
              <pre><code>let count = $state(0);
let doubled = $derived(count * 2);</code></pre>
          </div>

          <h2>Advanced Hydration Strategies</h2>
          <p>Hydration has long been a bottleneck for heavy client-side applications. Modern SvelteKit strategies focus on resumability and partial hydration, ensuring that users can interact with the page as quickly as possible without waiting for the entire JavaScript bundle to execute.</p>
          
          <blockquote>
              "Performance is not just about speed; it's about the perception of responsiveness and the reliability of the system under load."
          </blockquote>

          <h2>Holistic Architecture</h2>
          <p>Building a successful application requires more than just a good framework. It requires a deep understanding of data flow, security, and scalability. In the coming years, we will see a tighter integration between edge computing and frontend frameworks, blurring the lines between client and server.</p>
      `,
            date: "Jan 15, 2026",
            readTime: "5 min read",
            category: "Development",
            tags: ["SvelteKit", "Performance", "Web-Standards"],
            authorName: "Moueen Togarvi",
            authorRole: "Full Stack Engineer",
            authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Moueen"
        },
        {
            title: "The Human Element in AI Design",
            slug: "ai-design-human",
            excerpt: "How to build intelligent interfaces that feel personal, intuitive, and truly architected for people rather than just data points.",
            content: `
          <p>As Artificial Intelligence becomes ubiquitous, the challenge for engineers shifts from "can we build it?" to "how should it feel?". AI is no longer just a backend process; it's an active participant in the user experience.</p>

          <h2>Empathy in Algorithms</h2>
          <p>Designing for AI requires a new kind of empathy. We must understand not only what the user wants but also how they might perceive the AI's suggestions and actions. It's about building trust through transparency and consistency.</p>

          <h2>Intelligent Interfaces</h2>
          <p>Modern UI must be adaptive. An interface that learns from its user can provide a seamless, friction-free experience. However, this adaptivity must be balanced with user control to avoid "uncanny valley" interactions where the UI feels intrusive.</p>

          <h2>Architecture for People</h2>
          <p>At its core, all technology is built for people. AI is a tool to augment human capabilities, not replace them. By focusing on human-centric design, we can create AI systems that are not only powerful but also intuitive and delightful to use.</p>
      `,
            date: "Jan 10, 2026",
            readTime: "8 min read",
            category: "AI & UI",
            tags: ["AI", "UX", "Product-Design"],
            authorName: "Moueen Togarvi",
            authorRole: "Product Designer",
            authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Moueen"
        }
    ]

    for (const p of blogPosts) {
        await prisma.blogPost.upsert({
            where: { slug: p.slug },
            update: p,
            create: p,
        })
    }

    // Seed Projects
    const projects = [
        {
            title: "Neon E-Commerce Platform",
            description: "A futuristic shopping experience with real-time inventory management, 3D product previews using Three.js, and seamless Stripe integration for payments.",
            tags: ["SvelteKit", "Three.js", "Stripe", "PostgreSQL"],
            link: "#",
            github: "#",
            image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1600",
            type: "Web App"
        },
        {
            title: "AI Analytics Dashboard",
            description: "Enterprise analytics platform visualizing large datasets with machine learning insights, real-time data processing, and interactive D3.js charts.",
            tags: ["Django", "Python", "D3.js", "TensorFlow"],
            link: "#",
            github: "#",
            image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=1600",
            type: "Enterprise"
        }
    ]

    for (const p of projects) {
        await prisma.project.upsert({
            where: { id: p.title.toLowerCase().replace(/ /g, '-') },
            update: p,
            create: {
                id: p.title.toLowerCase().replace(/ /g, '-'),
                ...p
            },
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
