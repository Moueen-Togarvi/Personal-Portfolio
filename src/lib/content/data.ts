// Single source of truth for portfolio content.
// Used by prisma/seed.ts to fill the database, and by the site as a fallback when the database is unreachable.

export const profile = {
	"name": "Moueen Togarvi",
	"authorRole": "Full Stack Engineer",
	"experience": "2+ Years",
	"email": "moueenuddintogarvi41@gmail.com",
	"resume": "/images/portpf.pdf",
	"github": "https://github.com/Moueen-Togarvi",
	"linkedin": "https://linkedin.com/in/moueen-togarvi-1b717a37b",
	"twitter": "https://x.com/Moueen_togarvi",
	"location": "Pakistan",
	"timezone": "Asia/Karachi"
};

export const heroPhrases: string[] = [
	"Scalable Systems.",
	"SaaS Web App.",
	"Full Stack Web.",
	"Business."
];

export const headlineWords: string[] = [
	"Digital Worlds",
	"Future Systems",
	"Premium UX"
];

export const specialties = [
	{
		"title": "Full Stack Engineer",
		"subtitle": "Building scalable systems"
	},
	{
		"title": "Systems Architect",
		"subtitle": "Designing digital ecosystems"
	},
	{
		"title": "Backend Specialist",
		"subtitle": "Optimizing for performance"
	},
	{
		"title": "Scalable Apps Expert",
		"subtitle": "Architecting high-performance apps"
	}
];

export const servicePhrases: string[] = [
	"Full Stack Dev",
	"Scalable Systems",
	"Premium Web Apps",
	"Systems Architecture"
];

export const skills = [
	{
		"name": "PostgreSQL",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
		"years": "1+ Years",
		"category": "Systems",
		"invertIcon": false,
		"bg": "rgba(51, 103, 145, 0.1)",
		"border": "rgba(51, 103, 145, 0.2)",
		"text": "#336791",
		"order": 1
	},
	{
		"name": "Prisma",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
		"years": "1+ Years",
		"category": "Systems",
		"invertIcon": true,
		"bg": "rgba(255, 255, 255, 0.05)",
		"border": "rgba(255, 255, 255, 0.1)",
		"text": "#FFF",
		"order": 2
	},
	{
		"name": "SvelteKit",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg",
		"years": "1+ Years",
		"category": "Frontend",
		"invertIcon": false,
		"bg": "rgba(255, 62, 0, 0.1)",
		"border": "rgba(255, 62, 0, 0.2)",
		"text": "#FF3E00",
		"order": 3
	},
	{
		"name": "TypeScript",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
		"years": "2+ Years",
		"category": "Language",
		"invertIcon": false,
		"bg": "rgba(49, 120, 198, 0.1)",
		"border": "rgba(49, 120, 198, 0.2)",
		"text": "#3178C6",
		"order": 4
	},
	{
		"name": "Tailwind",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
		"years": "2+ Years",
		"category": "Frontend",
		"invertIcon": false,
		"bg": "rgba(56, 189, 248, 0.1)",
		"border": "rgba(56, 189, 248, 0.2)",
		"text": "#38BDF8",
		"order": 6
	},
	{
		"name": "Django",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
		"years": "2+ Years",
		"category": "Backend",
		"invertIcon": true,
		"bg": "rgba(9, 46, 32, 0.1)",
		"border": "rgba(9, 46, 32, 0.2)",
		"text": "#092E20",
		"order": 7
	},
	{
		"name": "Python",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
		"years": "2+ Years",
		"category": "Language",
		"invertIcon": false,
		"bg": "rgba(55, 118, 171, 0.1)",
		"border": "rgba(55, 118, 171, 0.2)",
		"text": "#3776AB",
		"order": 8
	},
	{
		"name": "JavaScript",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
		"years": "2+ Years",
		"category": "Language",
		"invertIcon": false,
		"bg": "rgba(247, 223, 30, 0.1)",
		"border": "rgba(247, 223, 30, 0.2)",
		"text": "#F7DF1E",
		"order": 9
	},
	{
		"name": "Docker",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
		"years": "1+ Years",
		"category": "DevOps",
		"invertIcon": false,
		"bg": "rgba(33, 150, 243, 0.1)",
		"border": "rgba(33, 150, 243, 0.2)",
		"text": "#2196F3",
		"order": 10
	},
	{
		"name": "Postman",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
		"years": "2+ Years",
		"category": "Tools",
		"invertIcon": false,
		"bg": "rgba(255, 108, 55, 0.1)",
		"border": "rgba(255, 108, 55, 0.2)",
		"text": "#FF6C37",
		"order": 11
	},
	{
		"name": "Git",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
		"years": "2+ Years",
		"category": "Tools",
		"invertIcon": false,
		"bg": "rgba(240, 80, 50, 0.1)",
		"border": "rgba(240, 80, 50, 0.2)",
		"text": "#F05032",
		"order": 12
	},
	{
		"name": "Github",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
		"years": "2+ Years",
		"category": "Tools",
		"invertIcon": true,
		"bg": "rgba(255, 255, 255, 0.05)",
		"border": "rgba(255, 255, 255, 0.1)",
		"text": "#FFF",
		"order": 13
	},
	{
		"name": "HTML",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
		"years": "2+ Years",
		"category": "Frontend",
		"invertIcon": false,
		"bg": "rgba(227, 79, 38, 0.1)",
		"border": "rgba(227, 79, 38, 0.2)",
		"text": "#E34F26",
		"order": 14
	},
	{
		"name": "CSS",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
		"years": "2+ Years",
		"category": "Frontend",
		"invertIcon": false,
		"bg": "rgba(21, 114, 182, 0.1)",
		"border": "rgba(21, 114, 182, 0.2)",
		"text": "#1572B6",
		"order": 15
	},
	{
		"name": "Coffee",
		"icon": "☕",
		"years": "∞ Years",
		"category": "Essential",
		"invertIcon": false,
		"bg": "rgba(111, 78, 55, 0.1)",
		"border": "rgba(111, 78, 55, 0.2)",
		"text": "#6F4E37",
		"order": 16,
		"animate": true,
		"animateType": "bounce"
	},
	{
		"name": "Unity",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg",
		"years": "1+ Years",
		"category": "Game Dev",
		"invertIcon": true,
		"bg": "rgba(255, 255, 255, 0.05)",
		"border": "rgba(255, 255, 255, 0.1)",
		"text": "#FFF",
		"order": 17
	},
	{
		"name": "Unreal",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unrealengine/unrealengine-original.svg",
		"years": "1+ Years",
		"category": "Game Dev",
		"invertIcon": true,
		"bg": "rgba(255, 255, 255, 0.05)",
		"border": "rgba(255, 255, 255, 0.1)",
		"text": "#FFF",
		"order": 18
	},
	{
		"name": "Godot",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/godot/godot-original.svg",
		"years": "1+ Years",
		"category": "Game Dev",
		"invertIcon": false,
		"bg": "rgba(71, 140, 191, 0.1)",
		"border": "rgba(71, 140, 191, 0.2)",
		"text": "#478CBF",
		"order": 19
	},
	{
		"name": "Flame Engine",
		"icon": "flame",
		"years": "1+ Years",
		"category": "Game Dev",
		"invertIcon": false,
		"bg": "rgba(255, 106, 0, 0.1)",
		"border": "rgba(255, 106, 0, 0.2)",
		"text": "#FF6A00",
		"order": 20
	},
	{
		"name": "Flutter",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
		"years": "1+ Years",
		"category": "Mobile",
		"invertIcon": false,
		"bg": "rgba(2, 86, 155, 0.1)",
		"border": "rgba(2, 86, 155, 0.2)",
		"text": "#02569B",
		"order": 21
	},
	{
		"name": "React Native",
		"icon": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
		"years": "1+ Years",
		"category": "Mobile",
		"invertIcon": false,
		"bg": "rgba(97, 218, 251, 0.1)",
		"border": "rgba(97, 218, 251, 0.2)",
		"text": "#61DAFB",
		"order": 22
	}
];

export const services = [
	{
		"title": "Web Development",
		"description": "Fast, SEO-friendly websites and web apps",
		"image": "",
		"features": ["SvelteKit & Django", "SEO optimized", "Responsive"],
		"order": 1
	},
	{
		"title": "App Development",
		"description": "Mobile apps for iOS and Android",
		"image": "",
		"features": ["iOS & Android", "API integration", "Push notifications"],
		"order": 2
	},
	{
		"title": "Game Development",
		"description": "Browser and mobile games, from idea to launch",
		"image": "",
		"features": ["2D games", "Web & mobile", "Leaderboards"],
		"order": 3
	},
	{
		"title": "SaaS App",
		"description": "Subscription software with auth, billing and dashboards",
		"image": "",
		"features": ["User auth", "Subscriptions", "Admin dashboard"],
		"order": 4
	},
	{
		"title": "CRM",
		"description": "Custom CRM to manage leads, customers and sales",
		"image": "",
		"features": ["Lead tracking", "Sales pipeline", "Reports"],
		"order": 5
	}
];

export const projects = [
	{
		"title": "AnimateStack",
		"description": "A high-fidelity developer platform for ready-to-use animated UI components, featuring 3D previews with Three.js and an AI-powered component generator.",
		"tags": [
			"SvelteKit",
			"Django",
			"Three.js",
			"Redis",
			"OpenAI"
		],
		"link": "https://github.com/Moueen-Togarvi/AnimateStack",
		"github": "https://github.com/Moueen-Togarvi/AnimateStack",
		"image": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1600",
		"type": "Dev Platform"
	},
	{
		"title": "JARVIS AI Assistant",
		"description": "A Python-based virtual assistant that leverages voice commands and Gemini AI for intelligent task management, system control, and web interaction.",
		"tags": [
			"Python",
			"Gemini AI",
			"Speech Recognition",
			"Automation"
		],
		"link": "https://github.com/Moueen-Togarvi/A.I-Desktop-Assistant",
		"github": "https://github.com/Moueen-Togarvi/A.I-Desktop-Assistant",
		"image": "https://images.unsplash.com/photo-1589254065675-d0584d707d92?auto=format&fit=crop&q=80&w=1600",
		"type": "AI / Tool"
	},
	{
		"title": "Moon Realtime Chatapp",
		"description": "A high-performance realtime communication platform with instant messaging, presence tracking, and secure media sharing capabilities.",
		"tags": [
			"Django",
			"WebSockets",
			"Python",
			"PostgreSQL"
		],
		"link": "https://github.com/Moueen-Togarvi/Moon-realtime-chatapp",
		"github": "https://github.com/Moueen-Togarvi/Moon-realtime-chatapp",
		"image": "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&q=80&w=1600",
		"type": "Web App"
	},
	{
		"title": "Meme Generator Web App",
		"description": "A creative web application for generating and customizing viral memes with advanced image layering and typography controls.",
		"tags": [
			"Django",
			"Python",
			"JavaScript",
			"Image Processing"
		],
		"link": "https://github.com/Moueen-Togarvi/meme_Generator-Web-App",
		"github": "https://github.com/Moueen-Togarvi/meme_Generator-Web-App",
		"image": "https://images.unsplash.com/photo-1588615419957-bf66d53c6b49?auto=format&fit=crop&q=80&w=1600",
		"type": "Web App"
	},
	{
		"title": "Advance Inventory Management",
		"description": "Professional store management software designed for large-scale inventory tracking, sales analytics, and business automation.",
		"tags": [
			"Django",
			"Python",
			"PostgreSQL",
			"Analytics"
		],
		"link": "https://github.com/Moueen-Togarvi/Advance-Inventory-Store_Management",
		"github": "https://github.com/Moueen-Togarvi/Advance-Inventory-Store_Management",
		"image": "https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=1600",
		"type": "Business Solution"
	},
	{
		"title": "Construction Management",
		"description": "A specialized ERP system for managing construction projects, tracking resources, and optimizing site workflows.",
		"tags": [
			"Python",
			"Django",
			"Project Management",
			"ERP"
		],
		"link": "https://github.com/Moueen-Togarvi/Construction-Management",
		"github": "https://github.com/Moueen-Togarvi/Construction-Management",
		"image": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1600",
		"type": "Enterprise"
	},
	{
		"title": "Sajid Blog Site",
		"description": "A feature-rich personal blogging platform with multi-category support, advanced SEO optimization, and a custom content editor.",
		"tags": [
			"Django",
			"Python",
			"PostgreSQL",
			"SEO"
		],
		"link": "https://github.com/Moueen-Togarvi/Sajid_Blog_Site",
		"github": "https://github.com/Moueen-Togarvi/Sajid_Blog_Site",
		"image": "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1600",
		"type": "Web App"
	}
];

export const testimonials = [
	{
		"name": "Sajid",
		"role": "founder@ilmkiroshni",
		"text": "Moueen ne hamari blog site boht zabardast banayi hai. Boht achi service!",
		"rating": 5,
		"order": 1
	},
	{
		"name": "Dawood",
		"role": "Mart Owner",
		"text": "Moueen developed a custom POS software for our mart using Python and Django. It handles our inventory and sales seamlessly.",
		"rating": 4.5,
		"order": 1
	},
	{
		"name": "Elena Rodriguez",
		"role": "Product Manager",
		"text": "The attention to detail in the UI animations made our product feel incredibly premium. Highly recommended.",
		"rating": 4,
		"order": 2
	}
];

export const blogPosts = [
	{
		"title": "My Coding Journey 🚀",
		"slug": "my-coding-journey",
		"excerpt": "In 2019, when I was just 12 years old, I first heard about coding but had no idea how it actually worked. My cousin and mentor Farhan Ali Raza guided me to start with Python.",
		"content": "\n          <p>In 2019, when I was just 12 years old, I first heard about coding but had no idea how it actually worked. My cousin and mentor Farhan Ali Raza who was already working in programming, guided me to start with Python.</p>\n          <p>I took a few lessons from him, but honestly, I didn’t understand much at the time. I often felt confused and demotivated. I would start learning, stop after a while, then try again a month later and quit again. This cycle continued for some time(1.5years 🫢 ).</p>\n          <p>In 2021, during my intermediate studies, I decided to take coding seriously and restart my journey. I began learning from different resources such as Code with Mosh, CodeWithHarry, Traversy Media & w3schools.com. Gradually, my programming basics started becoming clearer.</p>\n          <p>At that time, I was only learning Python but not building anything real. I kept wondering how my mentor was building websites and applications, while I was only writing Python code. That curiosity pushed me to explore more.</p>\n          <p>While researching on the internet, I discovered Web Development and different technology stacks. Then I found the Sheryians Coding School YouTube channel, which truly changed my learning path. Through their content, I learned HTML and CSS much better and started building my own projects. This channel played a big role in helping me grow as a developer.</p>\n          <p>Once my frontend fundamentals became stronger, I again asked my mentor about backend development. At that time many developers were moving toward Node.js, but since my mentor Farhan Ali Raza was a Django developer, he recommended that I learn Django.</p>\n          <p>Big thanks to Farhan Ali Raza for guiding me, motivating me when I was stuck, and showing me the path of full-stack development.</p>\n          <p>I learned Django from different resources including CodingEntrepreneurs and Dennis Ivy, which are my favorite YouTube channels, and started building projects. Over time, I created several applications and continued improving my development skills. (Check my <a href=\"https://lnkd.in/dJGX3NZ5\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub profile</a> for projects!)</p>\n          <p>Later, I started working at Ace Studio on project-based work. After some time I wanted to work more closely with a team environment, so I moved forward and joined Coded Clouds.</p>\n          <p>Looking back, the biggest lesson is simple: <br/><strong>Consistency, patience, and building real projects can completely change your journey.</strong></p>\n          <p>#codingjourney #webdevelopment #django #fullstackdeveloper #programming #mentorship</p>\n      ",
		"date": "Mar 19, 2026",
		"category": "Journey",
		"tags": [
			"codingjourney",
			"webdevelopment",
			"django",
			"fullstackdeveloper",
			"programming",
			"mentorship"
		],
		"authorName": "Moueen Togarvi",
		"authorRole": "Full Stack Engineer"
	}
];

// Work history shown on the home page.
// TODO(Moueen): fill in real dates, roles and stack. These come from your "My Coding Journey" post and testimonials.
export type Experience = {
	company: string;
	role: string;
	period: string;
	current?: boolean;
	location?: string;
	description: string;
	highlights?: string[];
	tech: string[];
};

export const experience: Experience[] = [
	{
		company: "Tekron Solutions",
		role: "Django Developer",
		period: "May 2026 – Sep 2026",
		location: "Pakistan",
		description: "Built a SaaS application with Django.",
		highlights: [
			"Built a SaaS application in Django, from the data models to the features customers use.",
			"Worked on the backend, APIs and database behind the product."
		],
		tech: ["Django", "Python", "PostgreSQL"]
	},
	{
		company: "Coded Clouds",
		role: "Full Stack Developer",
		period: "Feb 2026 – May 2026",
		location: "Pakistan",
		description: "Building web applications as part of a product team.",
		highlights: [
			"Ship features across the stack, from the interface to the API and database.",
			"Work with the team on reviews, releases and keeping the codebase healthy."
		],
		tech: ["Django", "Python", "SvelteKit", "PostgreSQL"]
	},
	{
		company: "Ace Studio",
		role: "Developer, project-based",
		period: "Before Coded Clouds",
		description: "Delivered client projects end to end on a project basis.",
		highlights: [
			"Took client projects from requirements to a working, deployed product.",
			"Built backends with Django and the interfaces on top of them."
		],
		tech: ["Django", "Python", "JavaScript"]
	},
	{
		company: "Freelance",
		role: "Full Stack Developer",
		period: "Since 2021",
		description: "Custom software for clients, including a blog platform for Ilm ki Roshni and a POS system for a local mart.",
		highlights: [
			"Built a blog platform for Ilm ki Roshni.",
			"Built a custom POS system that handles inventory and sales for a local mart."
		],
		tech: ["Django", "Python", "PostgreSQL"]
	}
];

// Chip under the intro paragraph at the top of the home page.
export const venture = {
	role: "Founder & CEO",
	companies: [
		{ name: "Voquarn", href: "https://voquarn.com" },
		{ name: "Voquarn Games", href: "" }
	]
};

// Shown next to your name at the top of the home page.
export const age = 21;

// Intro paragraph at the top of the home page.
export const heroIntro =
	"I build web apps, mobile apps and games with Django, SvelteKit and Python, and run Voquarn, a studio shipping products for clients and players.";

// Social links that are not stored in the database profile.
// TODO(Moueen): replace with your own Instagram and Facebook profile URLs.
export const extraSocials = {
	instagram: "https://www.instagram.com/",
	facebook: "https://www.facebook.com/"
};

// Sponsors section on the home page.
// TODO(Moueen): set your real Buy Me a Coffee page, and enable GitHub Sponsors on your account.
export const sponsorLinks = {
	github: "https://github.com/sponsors/Moueen-Togarvi",
	coffee: "https://buymeacoffee.com/",
	openSlots: 4
};

// Titles that rotate in the "I'm a [ ... ] & ..." line at the top of the home page.
export const heroRoles = ["Indie App Developer", "Web Developer", "Game Developer"];
// Fixed text after the "&" in that line.
export const heroFixedRole = "Founder of Voquarn";
