import { db } from './index.js';
import { projects, skills, experience, education } from './schema.js';

export async function seedDatabase() {
	console.log('🌱 Seeding database...');

	try {
		// Insert sample projects
		await db.insert(projects).values([
			{
				title: 'Personal Portfolio',
				description: 'A modern portfolio website built with SvelteKit, Tailwind CSS, and Drizzle ORM. Features a responsive design, blog functionality, and contact form.',
				imageUrl: '/images/portfolio-project.jpg',
				githubUrl: 'https://github.com/yourusername/portfolio',
				liveUrl: 'https://yourportfolio.com',
				technologies: JSON.stringify(['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Drizzle ORM', 'PostgreSQL']),
				featured: true,
				order: 1
			},
			{
				title: 'E-commerce Platform',
				description: 'A full-stack e-commerce platform with user authentication, product management, shopping cart, and payment integration.',
				imageUrl: '/images/ecommerce-project.jpg',
				githubUrl: 'https://github.com/yourusername/ecommerce',
				liveUrl: 'https://ecommerce-demo.com',
				technologies: JSON.stringify(['React', 'Node.js', 'Express', 'MongoDB', 'Stripe']),
				featured: true,
				order: 2
			},
			{
				title: 'Task Management App',
				description: 'A collaborative task management application with real-time updates, team collaboration, and progress tracking.',
				imageUrl: '/images/task-app-project.jpg',
				githubUrl: 'https://github.com/yourusername/task-app',
				liveUrl: 'https://task-app-demo.com',
				technologies: JSON.stringify(['Vue.js', 'Firebase', 'Vuex', 'Vue Router']),
				featured: false,
				order: 3
			}
		]);

		// Insert sample skills
		await db.insert(skills).values([
			// Frontend
			{ name: 'HTML5', category: 'frontend', proficiency: 5, icon: 'html5', order: 1 },
			{ name: 'CSS3', category: 'frontend', proficiency: 5, icon: 'css3', order: 2 },
			{ name: 'JavaScript', category: 'frontend', proficiency: 5, icon: 'javascript', order: 3 },
			{ name: 'TypeScript', category: 'frontend', proficiency: 4, icon: 'typescript', order: 4 },
			{ name: 'React', category: 'frontend', proficiency: 4, icon: 'react', order: 5 },
			{ name: 'Vue.js', category: 'frontend', proficiency: 4, icon: 'vue', order: 6 },
			{ name: 'SvelteKit', category: 'frontend', proficiency: 4, icon: 'svelte', order: 7 },
			{ name: 'Tailwind CSS', category: 'frontend', proficiency: 4, icon: 'tailwind', order: 8 },
			
			// Backend
			{ name: 'Node.js', category: 'backend', proficiency: 4, icon: 'nodejs', order: 1 },
			{ name: 'Express.js', category: 'backend', proficiency: 4, icon: 'express', order: 2 },
			{ name: 'Python', category: 'backend', proficiency: 3, icon: 'python', order: 3 },
			{ name: 'Django', category: 'backend', proficiency: 3, icon: 'django', order: 4 },
			{ name: 'PostgreSQL', category: 'backend', proficiency: 4, icon: 'postgresql', order: 5 },
			{ name: 'MongoDB', category: 'backend', proficiency: 3, icon: 'mongodb', order: 6 },
			
			// Tools
			{ name: 'Git', category: 'tools', proficiency: 4, icon: 'git', order: 1 },
			{ name: 'Docker', category: 'tools', proficiency: 3, icon: 'docker', order: 2 },
			{ name: 'AWS', category: 'tools', proficiency: 3, icon: 'aws', order: 3 },
			{ name: 'Vercel', category: 'tools', proficiency: 4, icon: 'vercel', order: 4 }
		]);

		// Insert sample experience
		await db.insert(experience).values([
			{
				title: 'Senior Frontend Developer',
				company: 'Tech Company Inc.',
				location: 'San Francisco, CA',
				startDate: new Date('2022-01-01'),
				endDate: null,
				current: true,
				description: 'Lead frontend development for multiple web applications. Mentored junior developers and implemented best practices for code quality and performance.',
				technologies: JSON.stringify(['React', 'TypeScript', 'Next.js', 'Tailwind CSS']),
				order: 1
			},
			{
				title: 'Full Stack Developer',
				company: 'StartupXYZ',
				location: 'Remote',
				startDate: new Date('2020-06-01'),
				endDate: new Date('2021-12-31'),
				current: false,
				description: 'Developed and maintained multiple web applications. Worked with React, Node.js, and PostgreSQL. Implemented CI/CD pipelines and automated testing.',
				technologies: JSON.stringify(['React', 'Node.js', 'Express', 'PostgreSQL', 'Docker']),
				order: 2
			},
			{
				title: 'Junior Developer',
				company: 'Digital Agency',
				location: 'New York, NY',
				startDate: new Date('2019-01-01'),
				endDate: new Date('2020-05-31'),
				current: false,
				description: 'Built responsive websites and web applications for clients. Collaborated with designers and project managers to deliver high-quality products.',
				technologies: JSON.stringify(['JavaScript', 'Vue.js', 'CSS3', 'HTML5']),
				order: 3
			}
		]);

		// Insert sample education
		await db.insert(education).values([
			{
				degree: 'Bachelor of Science in Computer Science',
				institution: 'University of Technology',
				location: 'Boston, MA',
				startDate: new Date('2015-09-01'),
				endDate: new Date('2019-05-31'),
				current: false,
				description: 'Focused on software engineering, algorithms, and web development. Graduated with honors.',
				gpa: '3.8/4.0',
				order: 1
			},
			{
				degree: 'Web Development Bootcamp',
				institution: 'Coding Academy',
				location: 'Online',
				startDate: new Date('2018-06-01'),
				endDate: new Date('2018-12-31'),
				current: false,
				description: 'Intensive 6-month program covering full-stack web development technologies.',
				order: 2
			}
		]);

		console.log('✅ Database seeded successfully!');
	} catch (error) {
		console.error('❌ Error seeding database:', error);
		throw error;
	}
}
