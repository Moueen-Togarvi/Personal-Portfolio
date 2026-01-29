import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Start seeding...')

    // Seed Profile
    const profile = {
        name: "Moueen Togarvi",
        authorRole: "Full Stack Engineer",
        experience: "2+ Years",
        email: "moueenuddintogarvi41@gmail.com",
        resume: "/resume.pdf",
        github: "https://github.com/Moueen-Togarvi",
        linkedin: "https://linkedin.com/in/moueen-togarvi-1b717a37b",
        twitter: "https://x.com/Moueen_togarvi",
        location: "Pakistan",
        timezone: "Asia/Karachi"
    }

    await prisma.profile.upsert({
        where: { id: 'singleton' },
        update: profile,
        create: { id: 'singleton', ...profile }
    })

    // Seed Hero Phrases (for typewriter)
    const heroPhrases = [
        "Scalable Systems.",
        "SaaS Web App.",
        "Full Stack Web.",
        "Business.",
    ]

    await prisma.herosection.deleteMany()
    for (const [i, text] of heroPhrases.entries()) {
        await prisma.herosection.create({ data: { text, order: i } })
    }

    // Seed Headline Words (for About page)
    const headlineWords = [
        "Digital Worlds",
        "Future Systems",
        "Premium UX",
    ]

    await prisma.aboutpage.deleteMany()
    for (const [i, text] of headlineWords.entries()) {
        await prisma.aboutpage.create({ data: { text, order: i } })
    }

    // Seed Specialties (for rotating roles)
    const specialties = [
        { title: "Full Stack Engineer", subtitle: "Building scalable systems" },
        { title: "Systems Architect", subtitle: "Designing digital ecosystems" },
        { title: "Backend Specialist", subtitle: "Optimizing for performance" },
        { title: "Scalable Apps Expert", subtitle: "Architecting high-performance apps" },
    ]

    await prisma.navbar.deleteMany()
    for (const [i, s] of specialties.entries()) {
        await prisma.navbar.create({ data: { ...s, order: i } })
    }

    // Seed Service Phrases (for Services section typewriter)
    const servicePhrases = [
        "Full Stack Dev",
        "Scalable Systems",
        "Premium Web Apps",
        "Systems Architecture",
    ]

    await prisma.servicePhrase.deleteMany()
    for (const [i, text] of servicePhrases.entries()) {
        await prisma.servicePhrase.create({ data: { text, order: i } })
    }

    // Seed Skills
    const skills = [
        { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", years: "1+ Years", category: "Systems", invertIcon: false, bg: "rgba(51, 103, 145, 0.1)", border: "rgba(51, 103, 145, 0.2)", text: "#336791", order: 1 },
        { name: "Prisma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg", years: "1+ Years", category: "Systems", invertIcon: true, bg: "rgba(255, 255, 255, 0.05)", border: "rgba(255, 255, 255, 0.1)", text: "#FFF", order: 2 },
        { name: "SvelteKit", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg", years: "1+ Years", category: "Frontend", invertIcon: false, bg: "rgba(255, 62, 0, 0.1)", border: "rgba(255, 62, 0, 0.2)", text: "#FF3E00", order: 3 },
        { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", years: "2+ Years", category: "Language", invertIcon: false, bg: "rgba(49, 120, 198, 0.1)", border: "rgba(49, 120, 198, 0.2)", text: "#3178C6", order: 4 },
        { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", years: "2+ Years", category: "Frontend", invertIcon: false, bg: "rgba(56, 189, 248, 0.1)", border: "rgba(56, 189, 248, 0.2)", text: "#38BDF8", order: 6 },
        { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg", years: "2+ Years", category: "Backend", invertIcon: true, bg: "rgba(9, 46, 32, 0.1)", border: "rgba(9, 46, 32, 0.2)", text: "#092E20", order: 7 },
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", years: "2+ Years", category: "Language", invertIcon: false, bg: "rgba(55, 118, 171, 0.1)", border: "rgba(55, 118, 171, 0.2)", text: "#3776AB", order: 8 },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", years: "2+ Years", category: "Language", invertIcon: false, bg: "rgba(247, 223, 30, 0.1)", border: "rgba(247, 223, 30, 0.2)", text: "#F7DF1E", order: 9 },
        { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", years: "1+ Years", category: "DevOps", invertIcon: false, bg: "rgba(33, 150, 243, 0.1)", border: "rgba(33, 150, 243, 0.2)", text: "#2196F3", order: 10 },
        { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg", years: "2+ Years", category: "Tools", invertIcon: false, bg: "rgba(255, 108, 55, 0.1)", border: "rgba(255, 108, 55, 0.2)", text: "#FF6C37", order: 11 },
        { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", years: "2+ Years", category: "Tools", invertIcon: false, bg: "rgba(240, 80, 50, 0.1)", border: "rgba(240, 80, 50, 0.2)", text: "#F05032", order: 12 },
        { name: "Github", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", years: "2+ Years", category: "Tools", invertIcon: true, bg: "rgba(255, 255, 255, 0.05)", border: "rgba(255, 255, 255, 0.1)", text: "#FFF", order: 13 },
        { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", years: "2+ Years", category: "Frontend", invertIcon: false, bg: "rgba(227, 79, 38, 0.1)", border: "rgba(227, 79, 38, 0.2)", text: "#E34F26", order: 14 },
        { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", years: "2+ Years", category: "Frontend", invertIcon: false, bg: "rgba(21, 114, 182, 0.1)", border: "rgba(21, 114, 182, 0.2)", text: "#1572B6", order: 15 },
        { name: "Coffee", icon: "☕", years: "∞ Years", category: "Essential", invertIcon: false, bg: "rgba(111, 78, 55, 0.1)", border: "rgba(111, 78, 55, 0.2)", text: "#6F4E37", order: 16 }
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
            title: "Modern Web App",
            description: "Building high-performance, responsive web applications with SvelteKit and TypeScript, optimized for speed and SEO.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
            features: ["SEO Optimized", "Interactive UI", "Real-time updates"],
            order: 1
        },
        {
            title: "SaaS Application",
            description: "Scalable cloud-based software solutions with robust backend architectures and seamless user onboarding.",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
            features: ["User Auth", "Subscription logic", "API first"],
            order: 2
        },
        {
            title: "Premium Portfolio",
            description: "Curated digital experiences for creatives and professionals, featuring high-fidelity animations and bespoke design.",
            image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800",
            features: ["Motion Design", "Custom Layouts", "Brand-Centric"],
            order: 3
        },
        {
            title: "E-Commerce",
            description: "Modern online shopping experiences with secure payments, inventory tracking, and high-conversion checkouts.",
            image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=800",
            features: ["Payment Integration", "Inventory System", "Fast Checkout"],
            order: 4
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
            title: "AnimateStack",
            description: "A high-fidelity developer platform for ready-to-use animated UI components, featuring 3D previews with Three.js and an AI-powered component generator.",
            tags: ["SvelteKit", "Django", "Three.js", "Redis", "OpenAI"],
            link: "https://github.com/Moueen-Togarvi/AnimateStack",
            github: "https://github.com/Moueen-Togarvi/AnimateStack",
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1600",
            type: "Dev Platform"
        },
        {
            title: "JARVIS AI Assistant",
            description: "A Python-based virtual assistant that leverages voice commands and Gemini AI for intelligent task management, system control, and web interaction.",
            tags: ["Python", "Gemini AI", "Speech Recognition", "Automation"],
            link: "https://github.com/Moueen-Togarvi/A.I-Desktop-Assistant",
            github: "https://github.com/Moueen-Togarvi/A.I-Desktop-Assistant",
            image: "https://images.unsplash.com/photo-1589254065675-d0584d707d92?auto=format&fit=crop&q=80&w=1600",
            type: "AI / Tool"
        },
        {
            title: "Moon Realtime Chatapp",
            description: "A high-performance realtime communication platform with instant messaging, presence tracking, and secure media sharing capabilities.",
            tags: ["Django", "WebSockets", "Python", "PostgreSQL"],
            link: "https://github.com/Moueen-Togarvi/Moon-realtime-chatapp",
            github: "https://github.com/Moueen-Togarvi/Moon-realtime-chatapp",
            image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&q=80&w=1600",
            type: "Web App"
        },
        {
            title: "Meme Generator Web App",
            description: "A creative web application for generating and customizing viral memes with advanced image layering and typography controls.",
            tags: ["Django", "Python", "JavaScript", "Image Processing"],
            link: "https://github.com/Moueen-Togarvi/meme_Generator-Web-App",
            github: "https://github.com/Moueen-Togarvi/meme_Generator-Web-App",
            image: "https://images.unsplash.com/photo-1588615419957-bf66d53c6b49?auto=format&fit=crop&q=80&w=1600",
            type: "Web App"
        },
        {
            title: "Advance Inventory Management",
            description: "Professional store management software designed for large-scale inventory tracking, sales analytics, and business automation.",
            tags: ["Django", "Python", "PostgreSQL", "Analytics"],
            link: "https://github.com/Moueen-Togarvi/Advance-Inventory-Store_Management",
            github: "https://github.com/Moueen-Togarvi/Advance-Inventory-Store_Management",
            image: "https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=1600",
            type: "Business Solution"
        },
        {
            title: "Construction Management",
            description: "A specialized ERP system for managing construction projects, tracking resources, and optimizing site workflows.",
            tags: ["Python", "Django", "Project Management", "ERP"],
            link: "https://github.com/Moueen-Togarvi/Construction-Management",
            github: "https://github.com/Moueen-Togarvi/Construction-Management",
            image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1600",
            type: "Enterprise"
        },
        {
            title: "Sajid Blog Site",
            description: "A feature-rich personal blogging platform with multi-category support, advanced SEO optimization, and a custom content editor.",
            tags: ["Django", "Python", "PostgreSQL", "SEO"],
            link: "https://github.com/Moueen-Togarvi/Sajid_Blog_Site",
            github: "https://github.com/Moueen-Togarvi/Sajid_Blog_Site",
            image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1600",
            type: "Web App"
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

    // Seed Testimonials
    const testimonials = [
        {
            name: "Sarah Jenkins",
            role: "CTO @ TechFlow",
            text: "Moueen transformed our legacy dashboard into a high-performance Svelte app. The speed improvement was incredible.",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
            rating: 5,
            order: 1
        },
        {
            name: "David Chen",
            role: "Founder @ StartupX",
            text: "A true full-stack engineer who understands both design and database architecture. Delivered ahead of schedule.",
            image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
            rating: 5,
            order: 2
        },
        {
            name: "Elena Rodriguez",
            role: "Product Manager",
            text: "The attention to detail in the UI animations made our product feel incredibly premium. Highly recommended.",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
            rating: 5,
            order: 3
        }
    ]

    for (const t of testimonials) {
        await prisma.testimonial.upsert({
            where: { id: t.name.toLowerCase().replace(/ /g, '-') },
            update: t,
            create: { id: t.name.toLowerCase().replace(/ /g, '-'), ...t }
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
