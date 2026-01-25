<script lang="ts">
	import { onMount } from 'svelte';
	
	let isLoaded = false;
	let currentSkill = 0;
	
	const skills = [
		{ name: 'Frontend Development', level: 95, color: '#8b5cf6' },
		{ name: 'Backend Development', level: 90, color: '#06b6d4' },
		{ name: 'Mobile Development', level: 85, color: '#10b981' },
		{ name: 'Blockchain Development', level: 80, color: '#f59e0b' },
		{ name: 'UI/UX Design', level: 88, color: '#ef4444' },
		{ name: 'DevOps', level: 75, color: '#8b5cf6' }
	];

	const experience = [
		{
			title: 'Senior Full Stack Developer',
			company: 'Tech Solutions Inc.',
			period: '2022 - Present',
			description: 'Leading development of scalable web applications using modern technologies. Mentoring junior developers and implementing best practices.',
			technologies: ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker']
		},
		{
			title: 'Full Stack Developer',
			company: 'Digital Innovations',
			period: '2020 - 2022',
			description: 'Developed and maintained multiple web applications. Collaborated with cross-functional teams to deliver high-quality software solutions.',
			technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Redis', 'Kubernetes']
		},
		{
			title: 'Frontend Developer',
			company: 'Creative Agency',
			period: '2019 - 2020',
			description: 'Created responsive and interactive user interfaces. Focused on user experience and performance optimization.',
			technologies: ['JavaScript', 'CSS3', 'HTML5', 'Sass', 'Webpack']
		}
	];

	const education = [
		{
			degree: 'Bachelor of Computer Science',
			school: 'University of Technology',
			period: '2015 - 2019',
			description: 'Specialized in Software Engineering and Web Development. Graduated with honors.'
		},
		{
			degree: 'Full Stack Web Development',
			school: 'Tech Bootcamp',
			period: '2019',
			description: 'Intensive program covering modern web development technologies and best practices.'
		}
	];

	onMount(() => {
		isLoaded = true;
		
		// Animate skills on scroll
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					entry.target.classList.add('animate');
				}
			});
		});

		document.querySelectorAll('.skill-bar').forEach(bar => {
			observer.observe(bar);
		});
	});

	function smoothScrollToSection(sectionId: string) {
		const element = document.querySelector(sectionId);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
	}
</script>

<svelte:head>
	<title>About Me - Moueen's Portfolio</title>
	<meta name="description" content="Learn more about Moueen, a passionate full stack developer with expertise in modern web technologies." />
</svelte:head>

<main class="about-page">
	<!-- Hero Section -->
	<section class="about-hero">
		<div class="hero-content">
			<div class="hero-text">
				<h1 class="hero-title">
					<span class="title-highlight">About</span> Me
				</h1>
				<p class="hero-description">
					I'm a passionate full stack developer with over 5 years of experience creating 
					digital solutions that make a difference. I love turning complex problems into 
					simple, beautiful, and intuitive designs.
				</p>
				<div class="hero-stats">
					<div class="stat-item">
						<span class="stat-number">50+</span>
						<span class="stat-label">Projects Completed</span>
					</div>
					<div class="stat-item">
						<span class="stat-number">5+</span>
						<span class="stat-label">Years Experience</span>
					</div>
					<div class="stat-item">
						<span class="stat-number">100%</span>
						<span class="stat-label">Client Satisfaction</span>
					</div>
				</div>
			</div>
			<div class="hero-image">
				<div class="image-container">
					<div class="profile-image">
						<div class="image-placeholder">
							<svg viewBox="0 0 24 24" fill="currentColor">
								<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
							</svg>
						</div>
					</div>
					<div class="floating-elements">
						<div class="floating-icon" style="--delay: 0s">⚡</div>
						<div class="floating-icon" style="--delay: 1s">🚀</div>
						<div class="floating-icon" style="--delay: 2s">💻</div>
						<div class="floating-icon" style="--delay: 3s">🎨</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Skills Section -->
	<section class="skills-section" id="skills">
		<div class="container">
			<div class="section-header">
				<h2 class="section-title">Technical Skills</h2>
				<p class="section-description">
					Here are the technologies and tools I work with to bring ideas to life.
				</p>
			</div>
			
			<div class="skills-grid">
				{#each skills as skill, index}
					<div class="skill-item" class:loaded={isLoaded} style="--delay: {index * 0.1}s">
						<div class="skill-header">
							<span class="skill-name">{skill.name}</span>
							<span class="skill-percentage">{skill.level}%</span>
						</div>
						<div class="skill-bar">
							<div 
								class="skill-progress" 
								style="width: {skill.level}%; background: {skill.color};"
							></div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Experience Section -->
	<section class="experience-section" id="experience">
		<div class="container">
			<div class="section-header">
				<h2 class="section-title">Work Experience</h2>
				<p class="section-description">
					My professional journey and the companies I've had the pleasure to work with.
				</p>
			</div>
			
			<div class="timeline">
				{#each experience as exp, index}
					<div class="timeline-item" class:loaded={isLoaded} style="--delay: {index * 0.2}s">
						<div class="timeline-marker"></div>
						<div class="timeline-content">
							<div class="timeline-header">
								<h3 class="timeline-title">{exp.title}</h3>
								<span class="timeline-company">{exp.company}</span>
								<span class="timeline-period">{exp.period}</span>
							</div>
							<p class="timeline-description">{exp.description}</p>
							<div class="timeline-technologies">
								{#each exp.technologies as tech}
									<span class="tech-tag">{tech}</span>
								{/each}
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Education Section -->
	<section class="education-section" id="education">
		<div class="container">
			<div class="section-header">
				<h2 class="section-title">Education</h2>
				<p class="section-description">
					My educational background and continuous learning journey.
				</p>
			</div>
			
			<div class="education-grid">
				{#each education as edu, index}
					<div class="education-item" class:loaded={isLoaded} style="--delay: {index * 0.15}s">
						<div class="education-icon">
							<svg viewBox="0 0 24 24" fill="currentColor">
								<path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
							</svg>
						</div>
						<div class="education-content">
							<h3 class="education-degree">{edu.degree}</h3>
							<span class="education-school">{edu.school}</span>
							<span class="education-period">{edu.period}</span>
							<p class="education-description">{edu.description}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- CTA Section -->
	<section class="cta-section">
		<div class="container">
			<div class="cta-content">
				<h2 class="cta-title">Let's Work Together</h2>
				<p class="cta-description">
					I'm always interested in new opportunities and exciting projects. 
					Let's discuss how we can bring your ideas to life.
				</p>
				<div class="cta-buttons">
					<button class="btn btn-primary" on:click={() => smoothScrollToSection('#contact')}>
						Get In Touch
					</button>
					<button class="btn btn-secondary" on:click={() => smoothScrollToSection('#projects')}>
						View My Work
					</button>
				</div>
			</div>
		</div>
	</section>
</main>

<style>
	.about-page {
		min-height: 100vh;
		background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
	}

	/* Hero Section */
	.about-hero {
		padding: 8rem 2rem 4rem;
		background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
		position: relative;
		overflow: hidden;
	}

	.about-hero::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
					radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.1) 0%, transparent 50%);
		pointer-events: none;
	}

	.hero-content {
		max-width: 1200px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 4rem;
		align-items: center;
		position: relative;
		z-index: 1;
	}

	.hero-title {
		font-size: 3.5rem;
		font-weight: 700;
		margin-bottom: 1.5rem;
		line-height: 1.2;
	}

	.title-highlight {
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.hero-description {
		font-size: 1.2rem;
		color: #94a3b8;
		line-height: 1.6;
		margin-bottom: 2rem;
	}

	.hero-stats {
		display: flex;
		gap: 2rem;
	}

	.stat-item {
		text-align: center;
	}

	.stat-number {
		display: block;
		font-size: 2rem;
		font-weight: 700;
		color: #8b5cf6;
		margin-bottom: 0.5rem;
	}

	.stat-label {
		font-size: 0.9rem;
		color: #64748b;
		text-transform: uppercase;
		letter-spacing: 0.5px;
	}

	.hero-image {
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.image-container {
		position: relative;
		width: 300px;
		height: 300px;
	}

	.profile-image {
		width: 100%;
		height: 100%;
		border-radius: 50%;
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		padding: 4px;
		position: relative;
		z-index: 2;
	}

	.image-placeholder {
		width: 100%;
		height: 100%;
		border-radius: 50%;
		background: #1e293b;
		display: flex;
		align-items: center;
		justify-content: center;
		color: #64748b;
	}

	.image-placeholder svg {
		width: 120px;
		height: 120px;
	}

	.floating-elements {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		pointer-events: none;
	}

	.floating-icon {
		position: absolute;
		width: 40px;
		height: 40px;
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.2rem;
		animation: float 6s ease-in-out infinite;
		animation-delay: var(--delay);
	}

	.floating-icon:nth-child(1) { top: 10%; right: 10%; }
	.floating-icon:nth-child(2) { top: 20%; left: 5%; }
	.floating-icon:nth-child(3) { bottom: 20%; right: 5%; }
	.floating-icon:nth-child(4) { bottom: 10%; left: 10%; }

	/* Container */
	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 2rem;
	}

	/* Section Styles */
	.skills-section,
	.experience-section,
	.education-section {
		padding: 6rem 0;
	}

	.section-header {
		text-align: center;
		margin-bottom: 4rem;
	}

	.section-title {
		font-size: 2.5rem;
		font-weight: 700;
		margin-bottom: 1rem;
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.section-description {
		font-size: 1.1rem;
		color: #94a3b8;
		max-width: 600px;
		margin: 0 auto;
		line-height: 1.6;
	}

	/* Skills Grid */
	.skills-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 2rem;
	}

	.skill-item {
		opacity: 0;
		transform: translateY(30px);
		transition: all 0.6s ease;
		transition-delay: var(--delay);
	}

	.skill-item.loaded {
		opacity: 1;
		transform: translateY(0);
	}

	.skill-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.5rem;
	}

	.skill-name {
		font-weight: 600;
		color: #e0e0e0;
	}

	.skill-percentage {
		color: #8b5cf6;
		font-weight: 600;
	}

	.skill-bar {
		height: 8px;
		background: #334155;
		border-radius: 4px;
		overflow: hidden;
	}

	.skill-progress {
		height: 100%;
		border-radius: 4px;
		transition: width 1s ease;
		position: relative;
	}

	.skill-progress::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
		animation: shimmer 2s infinite;
	}

	/* Timeline */
	.timeline {
		position: relative;
		max-width: 800px;
		margin: 0 auto;
	}

	.timeline::before {
		content: '';
		position: absolute;
		left: 50%;
		top: 0;
		bottom: 0;
		width: 2px;
		background: linear-gradient(to bottom, #8b5cf6, #06b6d4);
		transform: translateX(-50%);
	}

	.timeline-item {
		position: relative;
		margin-bottom: 3rem;
		opacity: 0;
		transform: translateY(30px);
		transition: all 0.6s ease;
		transition-delay: var(--delay);
	}

	.timeline-item.loaded {
		opacity: 1;
		transform: translateY(0);
	}

	.timeline-item:nth-child(odd) .timeline-content {
		margin-right: 50%;
		padding-right: 2rem;
		text-align: right;
	}

	.timeline-item:nth-child(even) .timeline-content {
		margin-left: 50%;
		padding-left: 2rem;
		text-align: left;
	}

	.timeline-marker {
		position: absolute;
		left: 50%;
		top: 0;
		width: 16px;
		height: 16px;
		background: #8b5cf6;
		border: 4px solid #1e293b;
		border-radius: 50%;
		transform: translateX(-50%);
		z-index: 1;
	}

	.timeline-content {
		background: rgba(30, 41, 59, 0.5);
		padding: 2rem;
		border-radius: 12px;
		border: 1px solid rgba(139, 92, 246, 0.2);
		backdrop-filter: blur(10px);
	}

	.timeline-title {
		font-size: 1.3rem;
		font-weight: 600;
		color: #e0e0e0;
		margin-bottom: 0.5rem;
	}

	.timeline-company {
		color: #8b5cf6;
		font-weight: 500;
		margin-right: 1rem;
	}

	.timeline-period {
		color: #64748b;
		font-size: 0.9rem;
	}

	.timeline-description {
		color: #94a3b8;
		line-height: 1.6;
		margin: 1rem 0;
	}

	.timeline-technologies {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tech-tag {
		background: rgba(139, 92, 246, 0.2);
		color: #8b5cf6;
		padding: 0.25rem 0.75rem;
		border-radius: 20px;
		font-size: 0.8rem;
		font-weight: 500;
	}

	/* Education Grid */
	.education-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
		gap: 2rem;
	}

	.education-item {
		background: rgba(30, 41, 59, 0.5);
		padding: 2rem;
		border-radius: 12px;
		border: 1px solid rgba(139, 92, 246, 0.2);
		backdrop-filter: blur(10px);
		display: flex;
		gap: 1.5rem;
		opacity: 0;
		transform: translateY(30px);
		transition: all 0.6s ease;
		transition-delay: var(--delay);
	}

	.education-item.loaded {
		opacity: 1;
		transform: translateY(0);
	}

	.education-icon {
		width: 60px;
		height: 60px;
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.education-icon svg {
		width: 30px;
		height: 30px;
		color: white;
	}

	.education-degree {
		font-size: 1.2rem;
		font-weight: 600;
		color: #e0e0e0;
		margin-bottom: 0.5rem;
	}

	.education-school {
		color: #8b5cf6;
		font-weight: 500;
		margin-right: 1rem;
	}

	.education-period {
		color: #64748b;
		font-size: 0.9rem;
	}

	.education-description {
		color: #94a3b8;
		line-height: 1.6;
		margin-top: 0.5rem;
	}

	/* CTA Section */
	.cta-section {
		padding: 6rem 0;
		background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
		text-align: center;
	}

	.cta-title {
		font-size: 2.5rem;
		font-weight: 700;
		margin-bottom: 1rem;
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.cta-description {
		font-size: 1.1rem;
		color: #94a3b8;
		max-width: 600px;
		margin: 0 auto 2rem;
		line-height: 1.6;
	}

	.cta-buttons {
		display: flex;
		gap: 1rem;
		justify-content: center;
		flex-wrap: wrap;
	}

	.btn {
		padding: 1rem 2rem;
		border-radius: 8px;
		font-weight: 600;
		text-decoration: none;
		transition: all 0.3s ease;
		cursor: pointer;
		border: none;
		font-size: 1rem;
	}

	.btn-primary {
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		color: white;
	}

	.btn-primary:hover {
		transform: translateY(-2px);
		box-shadow: 0 10px 25px rgba(139, 92, 246, 0.4);
	}

	.btn-secondary {
		background: transparent;
		color: #8b5cf6;
		border: 2px solid #8b5cf6;
	}

	.btn-secondary:hover {
		background: #8b5cf6;
		color: white;
		transform: translateY(-2px);
	}

	/* Animations */
	@keyframes float {
		0%, 100% { transform: translateY(0px); }
		50% { transform: translateY(-20px); }
	}

	@keyframes shimmer {
		0% { transform: translateX(-100%); }
		100% { transform: translateX(100%); }
	}

	/* Responsive Design */
	@media (max-width: 768px) {
		.hero-content {
			grid-template-columns: 1fr;
			gap: 2rem;
			text-align: center;
		}

		.hero-title {
			font-size: 2.5rem;
		}

		.hero-stats {
			justify-content: center;
		}

		.timeline::before {
			left: 20px;
		}

		.timeline-item:nth-child(odd) .timeline-content,
		.timeline-item:nth-child(even) .timeline-content {
			margin-left: 40px;
			margin-right: 0;
			padding-left: 2rem;
			padding-right: 1rem;
			text-align: left;
		}

		.timeline-marker {
			left: 20px;
		}

		.education-grid {
			grid-template-columns: 1fr;
		}

		.cta-buttons {
			flex-direction: column;
			align-items: center;
		}
	}
</style>



