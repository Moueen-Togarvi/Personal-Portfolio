<script lang="ts">
	import { onMount } from 'svelte';

	// About section animations
	let aboutSectionVisible = false;
	let statsAnimated = false;
	let skillsAnimated = false;

	// Animate counters
	function animateCounter(element: HTMLElement, target: number) {
		let current = 0;
		const increment = target / 100;
		const timer = setInterval(() => {
			current += increment;
			if (current >= target) {
				current = target;
				clearInterval(timer);
			}
			element.textContent = Math.floor(current) + (target === 100 ? '%' : '+');
		}, 20);
	}

	// Animate skill bars
	function animateSkillBars() {
		const skillBars = document.querySelectorAll('.skill-progress') as NodeListOf<HTMLElement>;
		skillBars.forEach(bar => {
			const width = bar.getAttribute('data-width');
			if (width) {
				setTimeout(() => {
					bar.style.width = width + '%';
				}, 500);
			}
		});
	}

	// Intersection Observer for animations
	onMount(() => {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					if (entry.target.classList.contains('about-section')) {
						aboutSectionVisible = true;
						
						// Animate stats
						if (!statsAnimated) {
							const statNumbers = document.querySelectorAll('.stat-number') as NodeListOf<HTMLElement>;
							statNumbers.forEach(stat => {
								const targetAttr = stat.getAttribute('data-target');
								if (targetAttr) {
									const target = parseInt(targetAttr);
									animateCounter(stat, target);
								}
							});
							statsAnimated = true;
						}

						// Animate skill bars
						if (!skillsAnimated) {
							animateSkillBars();
							skillsAnimated = true;
						}
					}
				}
			});
		}, { threshold: 0.3 });

		const aboutSection = document.querySelector('.about-section');
		if (aboutSection) {
			observer.observe(aboutSection);
		}

		return () => {
			if (aboutSection) {
				observer.unobserve(aboutSection);
			}
		};
	});

		let mouseX = 0;
	let mouseY = 0;

	let isTerminalCollapsed = false;
	let isSidebarCollapsed = false;
	let activeTool = 'run';
	
	// Cloud technology interactive variables
	let isHovered = false;
	let cloudMouseX = 0;
	let cloudMouseY = 0;
	let clickedIcons = new Set();
	let pulseIntensity = 1;

	// Cloud technology interactive functions
	function handleMouseMove(event: MouseEvent) {
		const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
		cloudMouseX = event.clientX - rect.left;
		cloudMouseY = event.clientY - rect.top;
		isHovered = true;
		
		// Increase pulse intensity based on mouse movement
		pulseIntensity = Math.min(2, 1 + (Math.abs(event.movementX) + Math.abs(event.movementY)) / 100);
	}

	function handleMouseLeave() {
		isHovered = false;
		pulseIntensity = 1;
	}

	function handleIconClick(iconNumber: number) {
		clickedIcons.add(iconNumber);
		
		// Create ripple effect
		const icon = document.querySelector(`.icon-${iconNumber}`);
		if (icon) {
			const ripple = icon.querySelector('.icon-ripple');
			if (ripple) {
				ripple.classList.add('active');
				setTimeout(() => {
					ripple.classList.remove('active');
				}, 600);
			}
		}
		
		// Remove from clicked set after animation
		setTimeout(() => {
			clickedIcons.delete(iconNumber);
		}, 2000);
	}

	onMount(() => {
		const handleMouseMove = (e: MouseEvent) => {
			mouseX = e.clientX;
			mouseY = e.clientY;
		};

		window.addEventListener('mousemove', handleMouseMove);

		// Animate progress bars when they come into view
		const animateProgressBars = () => {
			const progressBars = document.querySelectorAll('.skill-progress');
			const observer = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const progressBar = entry.target as HTMLElement;
						const width = progressBar.getAttribute('data-width');
						if (width) {
							progressBar.style.setProperty('--target-width', `${width}%`);
							progressBar.style.width = `${width}%`;
						}
					}
				});
			}, { threshold: 0.5 });

			progressBars.forEach((bar) => {
				observer.observe(bar);
			});
		};

		// Delay animation to ensure DOM is ready
		setTimeout(animateProgressBars, 500);

		// Back to top button visibility
		const handleScroll = () => {
			const backToTopBtn = document.querySelector('.back-to-top');
			if (backToTopBtn) {
				if (window.scrollY > 300) {
					backToTopBtn.classList.add('visible');
				} else {
					backToTopBtn.classList.remove('visible');
				}
			}
		};

		window.addEventListener('scroll', handleScroll);

		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('scroll', handleScroll);
		};
	});

	function toggleTerminal() {
		isTerminalCollapsed = !isTerminalCollapsed;
	}

	function toggleSidebar() {
		isSidebarCollapsed = !isSidebarCollapsed;
	}

	function setActiveTool(tool: string) {
		activeTool = tool;
	}

	let activeFilter = 'all';
	let isSubmitting = false;
	let formData = {
		name: '',
		email: '',
		subject: '',
		message: ''
	};

	async function handleSubmit(event: Event) {
		event.preventDefault();
		isSubmitting = true;

		try {
			// Simulate form submission
			await new Promise(resolve => setTimeout(resolve, 2000));
			
			// Reset form
			formData = {
				name: '',
				email: '',
				subject: '',
				message: ''
			};

			// Show success message (you can implement a toast notification here)
			alert('Message sent successfully! I\'ll get back to you soon.');
		} catch (error) {
			alert('Failed to send message. Please try again.');
		} finally {
			isSubmitting = false;
		}
	}

	function filterProjects(filter: string) {
		activeFilter = filter;
		
		// Update filter buttons
		const filterButtons = document.querySelectorAll('.filter-btn');
		filterButtons.forEach(btn => {
			btn.classList.remove('active');
			if (btn.getAttribute('data-filter') === filter) {
				btn.classList.add('active');
			}
		});

		// Filter project cards
		const projectCards = document.querySelectorAll('.project-card');
		projectCards.forEach(card => {
			const htmlCard = card as HTMLElement;
			const category = htmlCard.getAttribute('data-category');
			if (filter === 'all' || category === filter) {
				htmlCard.style.display = 'block';
				htmlCard.style.animation = 'fadeInUp 0.5s ease forwards';
			} else {
				htmlCard.style.display = 'none';
			}
		});
	}

	function scrollToTop() {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	}

	function smoothScrollToSection(sectionId: string) {
		const element = document.querySelector(sectionId);
		if (element) {
			element.scrollIntoView({
				behavior: 'smooth',
				block: 'start'
			});
		}
	}
</script>

<svelte:head>
	<title>Moueen - Software Engineer Portfolio</title>
	<meta name="description" content="Full-stack software engineer specializing in modern web technologies" />
</svelte:head>

<section class="hero-section" id="hero">
	<!-- Earth Background Scene -->
	<div class="earth-background" on:mousemove={handleMouseMove} on:mouseleave={handleMouseLeave}>
		<!-- Earth Planet -->
				<div class="earth-container">
					<div class="earth">
						<div class="earth-surface">
					<!-- Earth continents and oceans -->
							<div class="continent continent-1"></div>
							<div class="continent continent-2"></div>
							<div class="continent continent-3"></div>
							<div class="continent continent-4"></div>
					<div class="continent continent-5"></div>
					<div class="continent continent-6"></div>
							</div>
				<div class="earth-atmosphere"></div>
						<div class="earth-shine"></div>
					</div>
				</div>

		<!-- Orbiting Satellites -->
		<div class="satellites">
			<div class="satellite satellite-1">
						<div class="satellite-body"></div>
						<div class="satellite-solar-panel"></div>
					</div>
			<div class="satellite satellite-2">
				<div class="satellite-body"></div>
				<div class="satellite-solar-panel"></div>
				</div>
				</div>

		<!-- Stars Background -->
		<div class="stars">
			<div class="star star-1"></div>
			<div class="star star-2"></div>
			<div class="star star-3"></div>
			<div class="star star-4"></div>
			<div class="star star-5"></div>
			<div class="star star-6"></div>
			<div class="star star-7"></div>
			<div class="star star-8"></div>
			<div class="star star-9"></div>
			<div class="star star-10"></div>
			<div class="star star-11"></div>
			<div class="star star-12"></div>
				</div>
				</div>

	<div class="hero-container">
		<!-- Left Side - Content -->
		<div class="hero-left">
			<h1 class="hero-title">
				Providing the best project experience
			</h1>
			<p class="hero-description">
				I'm a full stack software engineer with expertise in Website, Mobile, and Blockchain development. Check out my projects and more.
			</p>
				</div>

		<!-- Right Side - 3D Interactive Component -->
		<div class="hero-right">
			<div class="interactive-3d-container">
				<!-- 3D Floating Elements -->
				<div class="floating-3d-element element-1">
					<div class="cube-3d">
						<div class="cube-face front">💻</div>
						<div class="cube-face back">🚀</div>
						<div class="cube-face right">⚡</div>
						<div class="cube-face left">🎨</div>
						<div class="cube-face top">💡</div>
						<div class="cube-face bottom">🔧</div>
					</div>
				</div>
				
				<div class="floating-3d-element element-2">
					<div class="sphere-3d">
						<div class="sphere-surface">
							<div class="tech-icon">⚡</div>
						</div>
					</div>
				</div>
				
				<div class="floating-3d-element element-3">
					<div class="pyramid-3d">
						<div class="pyramid-face face-1">S</div>
						<div class="pyramid-face face-2">V</div>
						<div class="pyramid-face face-3">E</div>
						<div class="pyramid-face face-4">L</div>
					</div>
				</div>
				
				<!-- Interactive Particle System -->
				<div class="particle-system">
					<div class="particle" style="--delay: 0s; --duration: 3s;"></div>
					<div class="particle" style="--delay: 0.5s; --duration: 4s;"></div>
					<div class="particle" style="--delay: 1s; --duration: 2.5s;"></div>
					<div class="particle" style="--delay: 1.5s; --duration: 3.5s;"></div>
					<div class="particle" style="--delay: 2s; --duration: 2.8s;"></div>
					<div class="particle" style="--delay: 2.5s; --duration: 4.2s;"></div>
				</div>
				
				<!-- Interactive Code Blocks -->
				<div class="floating-code-block code-1">
					<div class="code-content">
						<span class="keyword">const</span> <span class="variable">portfolio</span> <span class="operator">=</span> <span class="string">'amazing'</span>
					</div>
				</div>
				
				<div class="floating-code-block code-2">
					<div class="code-content">
						<span class="function">create</span><span class="punctuation">()</span> <span class="operator">=&gt;</span> <span class="punctuation">&#123;</span>
					</div>
				</div>
				
				<div class="floating-code-block code-3">
					<div class="code-content">
						<span class="keyword">return</span> <span class="string">'success'</span>
					</div>
				</div>
				
				<!-- Interactive Holographic Grid -->
				<div class="holographic-grid">
					<div class="grid-line horizontal line-1"></div>
					<div class="grid-line horizontal line-2"></div>
					<div class="grid-line horizontal line-3"></div>
					<div class="grid-line vertical line-1"></div>
					<div class="grid-line vertical line-2"></div>
					<div class="grid-line vertical line-3"></div>
				</div>
				
				<!-- Interactive Cursor Trail -->
				<div class="cursor-trail"></div>
			</div>
		</div>
	</div>
</section>

<!-- Navigation Bar -->
<nav class="navbar">
	<div class="navbar-container">
		<!-- Brand/Name -->
		<div class="navbar-brand">
			<button class="brand-link" on:click={() => smoothScrollToSection('#hero')}>Moueen</button>
		</div>

		<!-- Navigation Links -->
		<div class="navbar-links">
			<button class="nav-link" on:click={() => smoothScrollToSection('#hero')}>Home</button>
			<button class="nav-link" on:click={() => smoothScrollToSection('#projects')}>Projects</button>
			<button class="nav-link" on:click={() => smoothScrollToSection('#skills')}>Skills</button>
			<a href="/about" class="nav-link">About</a>
			<button class="nav-link" on:click={() => smoothScrollToSection('#contact')}>Contact</button>
		</div>

		<!-- Social Icons -->
		<div class="navbar-social">
			<a href="https://github.com/moueen-togarvi" class="social-icon" target="_blank" rel="noopener">
				<svg viewBox="0 0 24 24" fill="currentColor">
					<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
				</svg>
			</a>
			<a href="https://linkedin.com/in/moueen-togarvi" class="social-icon" target="_blank" rel="noopener">
				<svg viewBox="0 0 24 24" fill="currentColor">
					<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
				</svg>
			</a>
			<a href="https://twitter.com/moueen_togarvi" class="social-icon" target="_blank" rel="noopener">
				<svg viewBox="0 0 24 24" fill="currentColor">
					<path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
				</svg>
			</a>
		</div>
	</div>
</nav>

<!-- Name Section -->
<section class="name-section">
	<div class="name-container">
		<div class="name-content">
			<div class="name-wrapper">
				<h1 class="main-name">
					<span class="name-part">Moueen</span>
					<span class="name-part">Togarvi</span>
				</h1>
				<div class="name-subtitle">
					<span class="typewriter-text">Full Stack Developer</span>
				</div>
				<div class="name-description">
					<p>Crafting digital experiences with passion and precision</p>
				</div>
			</div>
			
		<div class="name-visual">
			<div class="interactive-3d-coding-environment">
				<!-- 3D Coding Environment -->
				<div class="coding-environment-3d">
					<!-- 3D File Explorer -->
					<div class="file-explorer-3d">
						<div class="folder-item folder-open">
							<div class="folder-icon">📁</div>
							<div class="folder-name">src</div>
							<div class="folder-contents">
								<div class="file-item">
									<div class="file-icon">📄</div>
									<div class="file-name">App.svelte</div>
								</div>
								<div class="file-item">
									<div class="file-icon">📄</div>
									<div class="file-name">main.js</div>
								</div>
								<div class="file-item">
									<div class="file-icon">📄</div>
									<div class="file-name">style.css</div>
								</div>
							</div>
						</div>
					</div>
					
					<!-- 3D Code Editor -->
					<div class="code-editor-3d">
						<div class="editor-header-3d">
							<div class="editor-tabs-3d">
								<div class="tab-3d active">portfolio.svelte</div>
								<div class="tab-3d">styles.css</div>
								<div class="tab-3d">main.js</div>
							</div>
						</div>
						<div class="code-content-3d">
							<div class="code-line-3d">
								<span class="line-number">1</span>
								<span class="code-text"><span class="keyword">import</span> <span class="punctuation">&#123;</span> <span class="variable">onMount</span> <span class="punctuation">&#125;</span> <span class="keyword">from</span> <span class="string">'svelte'</span></span>
							</div>
							<div class="code-line-3d">
								<span class="line-number">2</span>
								<span class="code-text"><span class="keyword">let</span> <span class="variable">name</span> <span class="operator">=</span> <span class="string">'Moueen'</span></span>
							</div>
							<div class="code-line-3d">
								<span class="line-number">3</span>
								<span class="code-text"><span class="function">onMount</span><span class="punctuation">(()</span> <span class="operator">=&gt;</span> <span class="punctuation">&#123;</span></span>
							</div>
							<div class="code-line-3d indent">
								<span class="line-number">4</span>
								<span class="code-text"><span class="variable">console</span><span class="punctuation">.</span><span class="function">log</span><span class="punctuation">(</span><span class="string">'Portfolio loaded!'</span><span class="punctuation">)</span></span>
							</div>
							<div class="code-line-3d">
								<span class="line-number">5</span>
								<span class="code-text"><span class="punctuation">&#125;</span><span class="punctuation">)</span></span>
							</div>
						</div>
					</div>
					
					<!-- 3D Terminal -->
					<div class="terminal-3d">
						<div class="terminal-header-3d">
							<div class="terminal-title-3d">Terminal</div>
							<div class="terminal-controls-3d">
								<div class="control-dot-3d red"></div>
								<div class="control-dot-3d yellow"></div>
								<div class="control-dot-3d green"></div>
							</div>
						</div>
						<div class="terminal-content-3d">
							<div class="terminal-line-3d">
								<span class="prompt-3d">$</span> <span class="command-3d">npm run dev</span>
							</div>
							<div class="terminal-line-3d">
								<span class="output-3d">✓ Server running on port 3000</span>
							</div>
							<div class="terminal-line-3d">
								<span class="cursor-3d">_</span>
							</div>
						</div>
					</div>
				</div>
				
				<!-- Floating 3D Elements -->
				<div class="floating-tech-elements">
					<div class="tech-cube-3d">
						<div class="cube-face-3d front">⚡</div>
						<div class="cube-face-3d back">🚀</div>
						<div class="cube-face-3d right">💻</div>
						<div class="cube-face-3d left">🎨</div>
						<div class="cube-face-3d top">💡</div>
						<div class="cube-face-3d bottom">🔧</div>
					</div>
					
					<div class="tech-sphere-3d">
						<div class="sphere-surface-3d">
							<div class="tech-symbol">S</div>
						</div>
					</div>
					
					<div class="tech-pyramid-3d">
						<div class="pyramid-face-3d face-1">V</div>
						<div class="pyramid-face-3d face-2">E</div>
						<div class="pyramid-face-3d face-3">L</div>
						<div class="pyramid-face-3d face-4">T</div>
					</div>
				</div>
				
				<!-- Interactive Code Particles -->
				<div class="code-particles">
					<div class="code-particle" style="--delay: 0s; --duration: 2s;">&lt;/&gt;</div>
					<div class="code-particle" style="--delay: 0.3s; --duration: 2.5s;">{}</div>
					<div class="code-particle" style="--delay: 0.6s; --duration: 3s;">()</div>
					<div class="code-particle" style="--delay: 0.9s; --duration: 2.2s;">[]</div>
					<div class="code-particle" style="--delay: 1.2s; --duration: 2.8s;">=&gt;</div>
					<div class="code-particle" style="--delay: 1.5s; --duration: 3.2s;">import</div>
				</div>
				
				<!-- Interactive Grid System -->
				<div class="interactive-grid-3d">
					<div class="grid-node node-1"></div>
					<div class="grid-node node-2"></div>
					<div class="grid-node node-3"></div>
					<div class="grid-node node-4"></div>
					<div class="grid-node node-5"></div>
					<div class="grid-node node-6"></div>
					<div class="grid-node node-7"></div>
					<div class="grid-node node-8"></div>
					<div class="grid-node node-9"></div>
				</div>
				
				<!-- Interactive Light Beams -->
				<div class="light-beams">
					<div class="light-beam beam-1"></div>
					<div class="light-beam beam-2"></div>
					<div class="light-beam beam-3"></div>
				</div>
			</div>
		</div>
					<!-- Left Tools Panel -->
					<div class="tools-panel">
						<div class="tool-group">
							<button class="tool-btn {activeTool === 'run' ? 'active' : ''}" 
									title="Run Code" 
									on:click={() => setActiveTool('run')}
									on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.15) translateY(-3px)'}
									on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M8 5v14l11-7z"/>
								</svg>
								<div class="tool-ripple"></div>
							</button>
							<button class="tool-btn {activeTool === 'debug' ? 'active' : ''}" 
									title="Debug" 
									on:click={() => setActiveTool('debug')}
									on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.15) translateY(-3px)'}
									on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
								</svg>
								<div class="tool-ripple"></div>
							</button>
							<button class="tool-btn {activeTool === 'terminal' ? 'active' : ''}" 
									title="Toggle Terminal" 
									on:click={() => { setActiveTool('terminal'); toggleTerminal(); }}
									on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.15) translateY(-3px)'}
									on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M20 19V7H4v12h16m0-14c1.1 0 2 .9 2 2v14c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h16z"/>
								</svg>
								<div class="tool-ripple"></div>
							</button>
							<button class="tool-btn {activeTool === 'git' ? 'active' : ''}" 
									title="Git Status" 
									on:click={() => setActiveTool('git')}
									on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.15) translateY(-3px)'}
									on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
								</svg>
								<div class="tool-ripple"></div>
							</button>
						</div>
						
						<div class="file-browser">
							<button class="file-item active" 
									on:click={() => {}}
									on:mouseenter={(e) => e.currentTarget.style.transform = 'translateX(8px) scale(1.02)'}
									on:mouseleave={(e) => e.currentTarget.style.transform = 'translateX(0) scale(1)'}>
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
								</svg>
								<span>app.svelte</span>
								<div class="file-ripple"></div>
							</button>
							<button class="file-item" 
									on:click={() => {}}
									on:mouseenter={(e) => e.currentTarget.style.transform = 'translateX(8px) scale(1.02)'}
									on:mouseleave={(e) => e.currentTarget.style.transform = 'translateX(0) scale(1)'}>
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
								</svg>
								<span>index.ts</span>
								<div class="file-ripple"></div>
							</button>
							<button class="file-item" 
									on:click={() => {}}
									on:mouseenter={(e) => e.currentTarget.style.transform = 'translateX(8px) scale(1.02)'}
									on:mouseleave={(e) => e.currentTarget.style.transform = 'translateX(0) scale(1)'}>
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
								</svg>
								<span>style.css</span>
								<div class="file-ripple"></div>
							</button>
						</div>
					</div>

					<!-- Modern Real-Time Editor -->
					<div class="modern-editor">
						<!-- Editor Header -->
						<div class="editor-header">
							<div class="header-left">
								<div class="file-tabs">
									<div class="tab active">
										<span class="file-icon">⚡</span>
										<span class="file-name">portfolio.svelte</span>
										<span class="tab-close">×</span>
							</div>
									<div class="tab">
										<span class="file-icon">🎨</span>
										<span class="file-name">styles.css</span>
										<span class="tab-close">×</span>
							</div>
						</div>
							</div>
							<div class="header-right">
								<div class="live-status">
									<div class="status-dot live"></div>
									<span>LIVE</span>
							</div>
								<div class="collaborators">
									<div class="user-avatar">M</div>
									<div class="user-avatar">A</div>
									<div class="user-avatar">S</div>
									<span class="user-count">+2</span>
								</div>
							</div>
						</div>

						<!-- Code Editor -->
						<div class="code-editor">
							<div class="line-numbers">
								<span>1</span>
								<span>2</span>
								<span>3</span>
								<span>4</span>
								<span>5</span>
								<span>6</span>
								<span>7</span>
								<span>8</span>
								<span>9</span>
								<span>10</span>
							</div>
							<div class="code-lines">
							<div class="code-line">
									<span class="keyword">import</span> <span class="string">'./styles.css'</span>
							</div>
							<div class="code-line">
									<span class="keyword">import</span> <span class="punctuation">&#123;</span> <span class="variable">onMount</span> <span class="punctuation">&#125;</span> <span class="keyword">from</span> <span class="string">'svelte'</span>
							</div>
							<div class="code-line">
									<span class="keyword">import</span> <span class="punctuation">&#123;</span> <span class="variable">fade</span> <span class="punctuation">&#125;</span> <span class="keyword">from</span> <span class="string">'svelte/transition'</span>
							</div>
								<div class="code-line"></div>
							<div class="code-line">
									<span class="keyword">let</span> <span class="variable">name</span> <span class="operator">=</span> <span class="string">'Moueen'</span>
							</div>
							<div class="code-line">
									<span class="keyword">let</span> <span class="variable">projects</span> <span class="operator">=</span> <span class="punctuation">[</span><span class="punctuation">]</span>
							</div>
								<div class="code-line"></div>
							<div class="code-line">
									<span class="function">onMount</span><span class="punctuation">(</span><span class="keyword">async</span> <span class="punctuation">()</span> <span class="operator">=&gt;</span> <span class="punctuation">&#123;</span>
								</div>
								<div class="code-line indent">
									<span class="variable">projects</span> <span class="operator">=</span> <span class="keyword">await</span> <span class="function">fetchProjects</span><span class="punctuation">()</span>
							</div>
							<div class="code-line">
									<span class="punctuation">&#125;</span><span class="punctuation">)</span>
								</div>
							</div>
						</div>

						<!-- Status Bar -->
						<div class="status-bar">
							<div class="status-left">
								<span class="status-item">
									<span class="status-icon typing">✏️</span>
									<span>Moueen is typing...</span>
								</span>
								<span class="status-item">
									<span class="status-icon auto-save">💾</span>
									<span>Auto-save: ON</span>
								</span>
							</div>
							<div class="status-right">
								<span class="status-item">
									<span class="status-icon online">🟢</span>
									<span>3 online</span>
								</span>
							</div>
						</div>
					</div>

					<!-- Right Panels -->
					<div class="right-panels {isSidebarCollapsed ? 'collapsed' : ''}">
						<button class="sidebar-toggle" 
								on:click={toggleSidebar}
								on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
								on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
							<svg viewBox="0 0 24 24" fill="currentColor">
								<path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
							</svg>
						</button>
						
						<div class="debug-panel">
							<div class="panel-header">
								<span>Debug Console</span>
								<button class="panel-toggle" 
										on:click={() => {}}
										on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
										on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
									<svg viewBox="0 0 24 24" fill="currentColor">
										<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
									</svg>
								</button>
							</div>
							<div class="debug-content">
								<div class="debug-line success">✓ Build successful</div>
								<div class="debug-line info">ℹ Server running on port 3000</div>
								<div class="debug-line warning">⚠ 3 warnings found</div>
							</div>
						</div>
						
						<div class="git-panel">
							<div class="panel-header">
								<span>Git Status</span>
								<button class="panel-toggle" 
										on:click={() => {}}
										on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
										on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
									<svg viewBox="0 0 24 24" fill="currentColor">
										<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
									</svg>
								</button>
							</div>
							<div class="git-content">
								<div class="git-branch">
									<div class="branch-name">main</div>
									<div class="branch-status">↑ 2 commits ahead</div>
								</div>
								<div class="git-files">
									<div class="file-status modified">M app.svelte</div>
									<div class="file-status added">A new-feature.ts</div>
								</div>
							</div>
						</div>
					</div>

					<!-- Bottom Terminal -->
					<div class="terminal-panel {isTerminalCollapsed ? 'collapsed' : ''}">
						<div class="terminal-header">
							<div class="terminal-title">Terminal</div>
							<div class="terminal-controls">
								<button class="control-dot red" 
										on:click={() => {}}
										on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
										on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}></button>
								<button class="control-dot yellow" 
										on:click={() => {}}
										on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
										on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}></button>
								<button class="control-dot green" 
										on:click={() => {}}
										on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
										on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}></button>
								<button class="terminal-toggle" 
										on:click={toggleTerminal}
										on:mouseenter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
										on:mouseleave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
									<svg viewBox="0 0 24 24" fill="currentColor">
										<path d="M7 14l5-5 5 5z"/>
									</svg>
								</button>
							</div>
						</div>
						<div class="terminal-content">
							<div class="terminal-line">
								<span class="prompt">$</span> <span class="command">npm run dev</span>
							</div>
							<div class="terminal-line">
								<span class="output">> Local: http://localhost:3000</span>
							</div>
							<div class="terminal-line">
								<span class="output">> Ready in 1.2s</span>
							</div>
							<div class="terminal-line">
								<span class="cursor">_</span>
							</div>
						</div>
					</div>

					<!-- Floating Cursors -->
					<div class="floating-cursor cursor-1"></div>
					<div class="floating-cursor cursor-2"></div>
					<div class="floating-cursor cursor-3"></div>
					
					<!-- Floating Particles -->
					<div class="particle particle-1"></div>
					<div class="particle particle-2"></div>
					<div class="particle particle-3"></div>
					<div class="particle particle-4"></div>
					<div class="particle particle-5"></div>
					<div class="particle particle-6"></div>
					
					<!-- Floating Code Snippets -->
					<div class="floating-code code-1">&lt;/div&gt;</div>
					<div class="floating-code code-2">function()</div>
					<div class="floating-code code-3">import</div>
					
					<!-- Glow Effects -->
					<div class="glow-effect glow-1"></div>
					<div class="glow-effect glow-2"></div>
				</div>
			</div>

		</div>
		
		<div class="scroll-indicator">
			<div class="scroll-arrow">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M12 5v14M5 12l7 7 7-7"/>
				</svg>
			</div>
			<span>Scroll to explore</span>
		</div>
	</div>
</section>

<!-- Advanced About Section -->
<section class="about-section" id="about">
	<div class="container">
		<div class="section-header">
			<h2 class="section-title">
				<span class="title-accent">About</span> Me
			</h2>
			<p class="section-subtitle">
				Passionate developer creating innovative digital solutions
			</p>
		</div>

		<div class="about-content">
			<!-- Compact Profile Card -->
				<div class="profile-card">
					<div class="profile-image">
						<div class="image-placeholder">
						<svg class="avatar-icon" viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
								</svg>
						</div>
					</div>
					<div class="profile-info">
					<h3 class="profile-name">Moueen Togarvi</h3>
					<p class="profile-title">Full Stack Developer</p>
					<p class="profile-description">
						Passionate developer creating innovative digital solutions with modern web technologies.
					</p>
						<div class="profile-stats">
							<div class="stat">
							<span class="stat-number" data-target="50">0</span>
							<span class="stat-label">Projects</span>
							</div>
							<div class="stat">
							<span class="stat-number" data-target="5">0</span>
							<span class="stat-label">Years</span>
							</div>
							<div class="stat">
							<span class="stat-number" data-target="100">0</span>
							<span class="stat-label">Satisfaction</span>
						</div>
					</div>
				</div>
			</div>

			<!-- Compact Skills & Expertise -->
			<div class="skills-expertise">
				<div class="skills-section">
					<h3 class="skills-title">Technical Skills</h3>
				<div class="skills-grid">
							<div class="skill-item">
							<div class="skill-header">
								<span class="skill-name">Frontend</span>
								<span class="skill-percentage">95%</span>
							</div>
								<div class="skill-bar">
								<div class="skill-progress" data-width="95" style="background: linear-gradient(135deg, #8b5cf6, #6366f1);"></div>
								</div>
							</div>
							<div class="skill-item">
							<div class="skill-header">
								<span class="skill-name">Backend</span>
								<span class="skill-percentage">90%</span>
							</div>
								<div class="skill-bar">
								<div class="skill-progress" data-width="90" style="background: linear-gradient(135deg, #06b6d4, #0891b2);"></div>
								</div>
							</div>
							<div class="skill-item">
							<div class="skill-header">
								<span class="skill-name">Mobile</span>
								<span class="skill-percentage">85%</span>
							</div>
								<div class="skill-bar">
								<div class="skill-progress" data-width="85" style="background: linear-gradient(135deg, #10b981, #059669);"></div>
								</div>
							</div>
							<div class="skill-item">
							<div class="skill-header">
								<span class="skill-name">Blockchain</span>
								<span class="skill-percentage">80%</span>
							</div>
								<div class="skill-bar">
								<div class="skill-progress" data-width="80" style="background: linear-gradient(135deg, #f59e0b, #d97706);"></div>
								</div>
							</div>
						</div>
					</div>

				<div class="expertise-section">
					<h3 class="expertise-title">Technologies</h3>
					<div class="tech-grid">
						<div class="tech-category">
							<h4>Frontend</h4>
							<div class="tech-tags">
								<span class="tech-tag">React</span>
								<span class="tech-tag">Vue.js</span>
								<span class="tech-tag">Svelte</span>
								<span class="tech-tag">TypeScript</span>
								</div>
							</div>
						<div class="tech-category">
							<h4>Backend</h4>
							<div class="tech-tags">
								<span class="tech-tag">Node.js</span>
								<span class="tech-tag">Python</span>
								<span class="tech-tag">PostgreSQL</span>
								<span class="tech-tag">AWS</span>
								</div>
							</div>
						<div class="tech-category">
							<h4>Mobile</h4>
							<div class="tech-tags">
								<span class="tech-tag">React Native</span>
								<span class="tech-tag">Flutter</span>
								<span class="tech-tag">Swift</span>
								<span class="tech-tag">Kotlin</span>
								</div>
							</div>
						<div class="tech-category">
							<h4>Blockchain</h4>
							<div class="tech-tags">
								<span class="tech-tag">Solidity</span>
								<span class="tech-tag">Web3.js</span>
								<span class="tech-tag">Ethereum</span>
								<span class="tech-tag">IPFS</span>
								</div>
							</div>
						</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Projects Section -->
<section class="projects-section">
	<div class="container">
		<div class="section-header">
			<h2 class="section-title">
				<span class="title-accent">Featured</span> Projects
			</h2>
			<p class="section-subtitle">
				Explore my latest work and innovative solutions
			</p>
		</div>

		<!-- Project Filters -->
		<div class="project-filters">
			<button class="filter-btn active" data-filter="all" on:click={() => filterProjects('all')}>All</button>
			<button class="filter-btn" data-filter="web" on:click={() => filterProjects('web')}>Web Apps</button>
			<button class="filter-btn" data-filter="mobile" on:click={() => filterProjects('mobile')}>Mobile</button>
			<button class="filter-btn" data-filter="api" on:click={() => filterProjects('api')}>APIs</button>
			<button class="filter-btn" data-filter="tools" on:click={() => filterProjects('tools')}>Tools</button>
		</div>

		<!-- Projects Grid -->
		<div class="projects-grid">
			<!-- Project 1 -->
			<div class="project-card" data-category="web">
				<div class="project-image">
					<div class="project-overlay">
						<div class="project-links">
							<button class="project-link-btn">
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
								</svg>
								<span>Live Demo</span>
							</button>
							<button class="project-link-btn">
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
								</svg>
								<span>GitHub</span>
							</button>
						</div>
					</div>
					<div class="project-placeholder">
						<div class="project-icon">
							<svg viewBox="0 0 24 24" fill="currentColor">
								<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
							</svg>
						</div>
					</div>
				</div>
				<div class="project-content">
					<div class="project-category">Web Application</div>
					<h3 class="project-title">E-Commerce Platform</h3>
					<p class="project-description">
						A full-stack e-commerce solution with real-time inventory management, 
						secure payment processing, and advanced analytics dashboard.
					</p>
					<div class="project-tech">
						<span class="tech-tag">React</span>
						<span class="tech-tag">Node.js</span>
						<span class="tech-tag">MongoDB</span>
						<span class="tech-tag">Stripe</span>
					</div>
				</div>
			</div>

			<!-- Project 2 -->
			<div class="project-card" data-category="mobile">
				<div class="project-image">
					<div class="project-overlay">
						<div class="project-links">
							<button class="project-link-btn">
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
								</svg>
								<span>App Store</span>
							</button>
							<button class="project-link-btn">
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
								</svg>
								<span>GitHub</span>
							</button>
						</div>
					</div>
					<div class="project-placeholder">
						<div class="project-icon">
							<svg viewBox="0 0 24 24" fill="currentColor">
								<path d="M17 1.01L7 1c-1.1 0-1.99.9-1.99 2v18c0 1.1.89 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/>
							</svg>
						</div>
					</div>
				</div>
				<div class="project-content">
					<div class="project-category">Mobile App</div>
					<h3 class="project-title">TaskFlow Pro</h3>
					<p class="project-description">
						A productivity app with AI-powered task management, team collaboration 
						features, and intelligent scheduling algorithms.
					</p>
					<div class="project-tech">
						<span class="tech-tag">React Native</span>
						<span class="tech-tag">Firebase</span>
						<span class="tech-tag">AI/ML</span>
						<span class="tech-tag">Redux</span>
					</div>
				</div>
			</div>

			<!-- Project 3 -->
			<div class="project-card" data-category="api">
				<div class="project-image">
					<div class="project-overlay">
						<div class="project-links">
							<button class="project-link-btn">
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
								</svg>
								<span>API Docs</span>
							</button>
							<button class="project-link-btn">
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
								</svg>
								<span>GitHub</span>
							</button>
						</div>
					</div>
					<div class="project-placeholder">
						<div class="project-icon">
							<svg viewBox="0 0 24 24" fill="currentColor">
								<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
							</svg>
						</div>
					</div>
				</div>
				<div class="project-content">
					<div class="project-category">REST API</div>
					<h3 class="project-title">Analytics Engine</h3>
					<p class="project-description">
						High-performance analytics API with real-time data processing, 
						advanced caching, and comprehensive reporting capabilities.
					</p>
					<div class="project-tech">
						<span class="tech-tag">Python</span>
						<span class="tech-tag">FastAPI</span>
						<span class="tech-tag">Redis</span>
						<span class="tech-tag">PostgreSQL</span>
					</div>
				</div>
			</div>

			<!-- Project 4 -->
			<div class="project-card" data-category="tools">
				<div class="project-image">
					<div class="project-overlay">
						<div class="project-links">
							<button class="project-link-btn">
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
								</svg>
								<span>Try Demo</span>
							</button>
							<button class="project-link-btn">
								<svg viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
								</svg>
								<span>GitHub</span>
							</button>
						</div>
					</div>
					<div class="project-placeholder">
						<div class="project-icon">
							<svg viewBox="0 0 24 24" fill="currentColor">
								<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
							</svg>
						</div>
					</div>
				</div>
				<div class="project-content">
					<div class="project-category">Developer Tool</div>
					<h3 class="project-title">CodeGen Studio</h3>
					<p class="project-description">
						AI-powered code generation tool with intelligent templates, 
						automated testing, and seamless IDE integration.
					</p>
					<div class="project-tech">
						<span class="tech-tag">TypeScript</span>
						<span class="tech-tag">AI/ML</span>
						<span class="tech-tag">VS Code</span>
						<span class="tech-tag">Webpack</span>
					</div>
				</div>
			</div>
		</div>

		<!-- View More Button -->
		<div class="projects-footer">
			<button class="view-more-btn">
				<span>View All Projects</span>
				<svg viewBox="0 0 24 24" fill="currentColor">
					<path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
				</svg>
			</button>
		</div>
	</div>
</section>

<!-- Skills Section -->
<section class="skills-section">
	<div class="container">
		<div class="section-header">
			<h2 class="section-title">
				<span class="title-accent">Technical</span> Skills
			</h2>
			<p class="section-subtitle">
				Mastering the tools and technologies that power modern applications
			</p>
		</div>

		<!-- Skills Grid -->
		<div class="skills-grid">
			<!-- Frontend Skills -->
			<div class="skill-category">
				<div class="category-header">
					<div class="category-icon">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
						</svg>
					</div>
					<h3 class="category-title">Frontend Development</h3>
					<p class="category-description">Creating beautiful and responsive user interfaces</p>
				</div>
				<div class="skills-list">
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">React</span>
							<span class="skill-percentage">95%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="95"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">TypeScript</span>
							<span class="skill-percentage">90%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="90"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Svelte/SvelteKit</span>
							<span class="skill-percentage">88%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="88"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Tailwind CSS</span>
							<span class="skill-percentage">92%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="92"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Next.js</span>
							<span class="skill-percentage">85%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="85"></div>
						</div>
					</div>
				</div>
			</div>

			<!-- Backend Skills -->
			<div class="skill-category">
				<div class="category-header">
					<div class="category-icon">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
						</svg>
					</div>
					<h3 class="category-title">Backend Development</h3>
					<p class="category-description">Building robust and scalable server-side applications</p>
				</div>
				<div class="skills-list">
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Node.js</span>
							<span class="skill-percentage">90%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="90"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Python</span>
							<span class="skill-percentage">88%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="88"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Django</span>
							<span class="skill-percentage">85%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="85"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">PostgreSQL</span>
							<span class="skill-percentage">82%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="82"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">MongoDB</span>
							<span class="skill-percentage">80%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="80"></div>
						</div>
					</div>
				</div>
			</div>

			<!-- Tools & Technologies -->
			<div class="skill-category">
				<div class="category-header">
					<div class="category-icon">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
						</svg>
					</div>
					<h3 class="category-title">Tools & Technologies</h3>
					<p class="category-description">Essential tools for modern development workflow</p>
				</div>
				<div class="skills-list">
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Git & GitHub</span>
							<span class="skill-percentage">95%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="95"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Docker</span>
							<span class="skill-percentage">85%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="85"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">AWS</span>
							<span class="skill-percentage">80%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="80"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Vercel</span>
							<span class="skill-percentage">90%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="90"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Figma</span>
							<span class="skill-percentage">75%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="75"></div>
						</div>
					</div>
				</div>
			</div>

			<!-- Mobile Development -->
			<div class="skill-category">
				<div class="category-header">
					<div class="category-icon">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M17 1.01L7 1c-1.1 0-1.99.9-1.99 2v18c0 1.1.89 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/>
						</svg>
					</div>
					<h3 class="category-title">Mobile Development</h3>
					<p class="category-description">Creating cross-platform mobile experiences</p>
				</div>
				<div class="skills-list">
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">React Native</span>
							<span class="skill-percentage">85%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="85"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Flutter</span>
							<span class="skill-percentage">70%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="70"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Expo</span>
							<span class="skill-percentage">80%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="80"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">Firebase</span>
							<span class="skill-percentage">85%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="85"></div>
						</div>
					</div>
					<div class="skill-item">
						<div class="skill-info">
							<span class="skill-name">App Store</span>
							<span class="skill-percentage">75%</span>
						</div>
						<div class="skill-bar">
							<div class="skill-progress" data-width="75"></div>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Skills Summary -->
		<div class="skills-summary">
			<div class="summary-card">
				<div class="summary-icon">
					<svg viewBox="0 0 24 24" fill="currentColor">
						<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
					</svg>
				</div>
				<div class="summary-content">
					<h3>Continuous Learning</h3>
					<p>Always exploring new technologies and staying up-to-date with industry trends</p>
				</div>
			</div>
			<div class="summary-card">
				<div class="summary-icon">
					<svg viewBox="0 0 24 24" fill="currentColor">
						<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
					</svg>
				</div>
				<div class="summary-content">
					<h3>Problem Solving</h3>
					<p>Expert at breaking down complex problems into manageable solutions</p>
				</div>
			</div>
			<div class="summary-card">
				<div class="summary-icon">
					<svg viewBox="0 0 24 24" fill="currentColor">
						<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
					</svg>
				</div>
				<div class="summary-content">
					<h3>Team Collaboration</h3>
					<p>Experienced in working with cross-functional teams and agile methodologies</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Contact Section -->
<section class="contact-section">
	<div class="container">
		<div class="section-header">
			<h2 class="section-title">
				<span class="title-accent">Get In</span> Touch
			</h2>
			<p class="section-subtitle">
				Ready to bring your ideas to life? Let's create something amazing together
			</p>
		</div>

		<div class="contact-content">
			<!-- Contact Form -->
			<div class="contact-form-container">
				<form class="contact-form" on:submit={handleSubmit}>
					<div class="form-group">
						<label for="name" class="form-label">Full Name</label>
						<input 
							type="text" 
							id="name" 
							name="name" 
							class="form-input" 
							placeholder="Enter your full name"
							required
							bind:value={formData.name}
						/>
						<div class="input-ripple"></div>
					</div>

					<div class="form-group">
						<label for="email" class="form-label">Email Address</label>
						<input 
							type="email" 
							id="email" 
							name="email" 
							class="form-input" 
							placeholder="Enter your email address"
							required
							bind:value={formData.email}
						/>
						<div class="input-ripple"></div>
					</div>

					<div class="form-group">
						<label for="subject" class="form-label">Subject</label>
						<input 
							type="text" 
							id="subject" 
							name="subject" 
							class="form-input" 
							placeholder="What's this about?"
							required
							bind:value={formData.subject}
						/>
						<div class="input-ripple"></div>
					</div>

					<div class="form-group">
						<label for="message" class="form-label">Message</label>
						<textarea 
							id="message" 
							name="message" 
							class="form-textarea" 
							placeholder="Tell me about your project or idea..."
							rows="6"
							required
							bind:value={formData.message}
						></textarea>
						<div class="input-ripple"></div>
					</div>

					<button type="submit" class="submit-btn" disabled={isSubmitting}>
						{#if isSubmitting}
							<div class="loading-spinner"></div>
							<span>Sending...</span>
						{:else}
							<span>Send Message</span>
							<svg viewBox="0 0 24 24" fill="currentColor">
								<path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
							</svg>
						{/if}
					</button>
				</form>
			</div>

			<!-- Contact Information -->
			<div class="contact-info">
				<div class="contact-card">
					<div class="contact-icon">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
						</svg>
					</div>
					<div class="contact-details">
						<h3>Email</h3>
						<p>moueen.togarvi@example.com</p>
						<a href="mailto:moueen.togarvi@example.com" class="contact-link">Send Email</a>
					</div>
				</div>

				<div class="contact-card">
					<div class="contact-icon">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
						</svg>
					</div>
					<div class="contact-details">
						<h3>Phone</h3>
						<p>+1 (555) 123-4567</p>
						<a href="tel:+15551234567" class="contact-link">Call Now</a>
					</div>
				</div>

				<div class="contact-card">
					<div class="contact-icon">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
						</svg>
					</div>
					<div class="contact-details">
						<h3>Location</h3>
						<p>San Francisco, CA</p>
						<a href="#" class="contact-link">View on Map</a>
					</div>
				</div>

				<div class="contact-card">
					<div class="contact-icon">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
						</svg>
					</div>
					<div class="contact-details">
						<h3>GitHub</h3>
						<p>@moueen-togarvi</p>
						<a href="https://github.com/moueen-togarvi" class="contact-link" target="_blank" rel="noopener">View Profile</a>
					</div>
				</div>
			</div>
		</div>

		<!-- Social Links -->
		<div class="social-links">
			<a href="https://linkedin.com/in/moueen-togarvi" class="social-link" target="_blank" rel="noopener">
				<svg viewBox="0 0 24 24" fill="currentColor">
					<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
				</svg>
				<span>LinkedIn</span>
			</a>
			<a href="https://twitter.com/moueen_togarvi" class="social-link" target="_blank" rel="noopener">
				<svg viewBox="0 0 24 24" fill="currentColor">
					<path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
				</svg>
				<span>Twitter</span>
			</a>
			<a href="https://github.com/moueen-togarvi" class="social-link" target="_blank" rel="noopener">
				<svg viewBox="0 0 24 24" fill="currentColor">
					<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
				</svg>
				<span>GitHub</span>
			</a>
		</div>
	</div>
</section>

<!-- Footer Section -->
<footer class="footer-section">
	<div class="container">
		<div class="footer-content">
			<!-- Footer Brand -->
			<div class="footer-brand">
				<div class="footer-logo">
					<div class="logo-icon">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
						</svg>
					</div>
					<div class="logo-text">
						<h3>Moueen Togarvi</h3>
						<p>Full Stack Developer</p>
					</div>
				</div>
				<p class="footer-description">
					Passionate about creating innovative solutions and bringing ideas to life through code. 
					Let's build something amazing together.
				</p>
				<div class="footer-social">
					<a href="https://linkedin.com/in/moueen-togarvi" class="social-icon" target="_blank" rel="noopener">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
						</svg>
					</a>
					<a href="https://github.com/moueen-togarvi" class="social-icon" target="_blank" rel="noopener">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
						</svg>
					</a>
					<a href="https://twitter.com/moueen_togarvi" class="social-icon" target="_blank" rel="noopener">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
						</svg>
					</a>
					<a href="mailto:moueen.togarvi@example.com" class="social-icon">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
						</svg>
					</a>
				</div>
			</div>

			<!-- Footer Links -->
			<div class="footer-links">
				<div class="link-group">
					<h4>Navigation</h4>
					<ul>
						<li><a href="#hero" class="footer-link">Home</a></li>
						<li><a href="#about" class="footer-link">About</a></li>
						<li><a href="#projects" class="footer-link">Projects</a></li>
						<li><a href="#skills" class="footer-link">Skills</a></li>
						<li><a href="#contact" class="footer-link">Contact</a></li>
					</ul>
				</div>
				<div class="link-group">
					<h4>Projects</h4>
					<ul>
						<li><a href="#" class="footer-link">E-Commerce Platform</a></li>
						<li><a href="#" class="footer-link">TaskFlow Pro</a></li>
						<li><a href="#" class="footer-link">Analytics Engine</a></li>
						<li><a href="#" class="footer-link">CodeGen Studio</a></li>
					</ul>
				</div>
				<div class="link-group">
					<h4>Resources</h4>
					<ul>
						<li><a href="#" class="footer-link">Resume</a></li>
						<li><a href="#" class="footer-link">Blog</a></li>
						<li><a href="#" class="footer-link">Portfolio</a></li>
						<li><a href="#" class="footer-link">Case Studies</a></li>
					</ul>
				</div>
			</div>
		</div>

		<!-- Footer Bottom -->
		<div class="footer-bottom">
			<div class="footer-copyright">
				<p>&copy; 2024 Moueen Togarvi. All rights reserved.</p>
				<p>Built with ❤️ using SvelteKit & Tailwind CSS</p>
			</div>
			<div class="footer-tech">
				<span>Powered by</span>
				<div class="tech-badges">
					<span class="tech-badge">SvelteKit</span>
					<span class="tech-badge">Tailwind CSS</span>
					<span class="tech-badge">TypeScript</span>
				</div>
			</div>
		</div>
	</div>

	<!-- Back to Top Button -->
	<button class="back-to-top" on:click={scrollToTop}>
		<svg viewBox="0 0 24 24" fill="currentColor">
			<path d="M7 14l5-5 5 5z"/>
		</svg>
	</button>
</footer>

<style>
	/* Navigation Bar Styles */
	.navbar {
		position: fixed;
		top: 2rem;
		left: 50%;
		transform: translateX(-50%);
		z-index: 1000;
		width: 100%;
		max-width: 800px;
		padding: 0 2rem;
	}

	.navbar-container {
		background: rgba(16, 24, 32, 0.95);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 50px;
		padding: 1rem 2rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		backdrop-filter: blur(20px);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
		transition: all 0.3s ease;
	}

	.navbar-container:hover {
		box-shadow: 0 12px 40px rgba(139, 92, 246, 0.2);
		border-color: rgba(139, 92, 246, 0.3);
	}

	/* Brand/Name */
	.navbar-brand {
		flex-shrink: 0;
	}

	.brand-link {
		font-size: 1.25rem;
		font-weight: 700;
		color: #3399ff;
		text-decoration: none;
		transition: all 0.3s ease;
		background: none;
		border: none;
		cursor: pointer;
		padding: 0;
	}

	.brand-link:hover {
		color: #4da6ff;
		transform: scale(1.05);
	}

	/* Navigation Links */
	.navbar-links {
		display: flex;
		align-items: center;
		gap: 2rem;
		flex: 1;
		justify-content: center;
	}

	.nav-link {
		color: #e0e0e0;
		text-decoration: none;
		font-size: 0.95rem;
		font-weight: 500;
		transition: all 0.3s ease;
		position: relative;
		padding: 0.5rem 0;
		background: none;
		border: none;
		cursor: pointer;
	}

	.nav-link::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		width: 0;
		height: 2px;
		background: linear-gradient(90deg, #8b5cf6, #3399ff);
		transition: width 0.3s ease;
	}

	.nav-link:hover {
		color: #ffffff;
		transform: translateY(-2px);
	}

	.nav-link:hover::after {
		width: 100%;
	}


	/* Social Icons */
	.navbar-social {
		display: flex;
		align-items: center;
		gap: 1rem;
		flex-shrink: 0;
	}

	.navbar-social .social-icon {
		width: 24px;
		height: 24px;
		color: #e0e0e0;
		text-decoration: none;
		transition: all 0.3s ease;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.navbar-social .social-icon:hover {
		color: #8b5cf6;
		transform: scale(1.2);
	}

	.navbar-social .social-icon svg {
		width: 100%;
		height: 100%;
	}

	/* Responsive Design */
	@media (max-width: 768px) {
		.navbar {
			top: 1rem;
			padding: 0 1rem;
		}

		.navbar-container {
			padding: 0.75rem 1.5rem;
		}

		.navbar-links {
			gap: 1rem;
		}

		.nav-link {
			font-size: 0.85rem;
		}

		.brand-link {
			font-size: 1.1rem;
		}

		.navbar-social {
			gap: 0.75rem;
		}

		.navbar-social .social-icon {
			width: 20px;
			height: 20px;
		}
	}

	@media (max-width: 640px) {
		.navbar-links {
			display: none;
		}

		.navbar-container {
			justify-content: space-between;
		}
	}

	/* Hero Section Styles */
	.hero-section {
		position: relative;
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: 'Inter', sans-serif;
		background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
		overflow: hidden;
	}

	.hero-container {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 4rem;
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 2rem;
		align-items: center;
		position: relative;
		z-index: 10;
	}

	.hero-left {
		position: relative;
		z-index: 10;
	}

	.hero-right {
		position: relative;
		height: 600px;
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 10;
		perspective: 1000px;
	}

	/* 3D Interactive Container */
	.interactive-3d-container {
		position: relative;
		width: 100%;
		height: 100%;
		perspective: 2000px;
		transform-style: preserve-3d;
	}

	/* 3D Floating Elements */
	.floating-3d-element {
		position: absolute;
		transform-style: preserve-3d;
		animation: float3D 6s ease-in-out infinite;
	}

	.floating-3d-element.element-1 {
		top: 20%;
		left: 10%;
		animation-delay: 0s;
	}

	.floating-3d-element.element-2 {
		top: 60%;
		right: 15%;
		animation-delay: 2s;
	}

	.floating-3d-element.element-3 {
		top: 40%;
		left: 50%;
		animation-delay: 4s;
	}

	@keyframes float3D {
		0%, 100% { 
			transform: translateY(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg);
		}
		25% { 
			transform: translateY(-20px) rotateX(10deg) rotateY(90deg) rotateZ(5deg);
		}
		50% { 
			transform: translateY(-10px) rotateX(20deg) rotateY(180deg) rotateZ(10deg);
		}
		75% { 
			transform: translateY(-30px) rotateX(10deg) rotateY(270deg) rotateZ(5deg);
		}
	}

	/* 3D Cube */
	.cube-3d {
		position: relative;
		width: 60px;
		height: 60px;
		transform-style: preserve-3d;
		animation: rotate3D 8s linear infinite;
	}

	.cube-face {
		position: absolute;
		width: 60px;
		height: 60px;
		background: linear-gradient(135deg, rgba(139, 92, 246, 0.8), rgba(6, 182, 212, 0.8));
		border: 2px solid rgba(255, 255, 255, 0.3);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.5rem;
		backdrop-filter: blur(10px);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
	}

	.cube-face.front { transform: rotateY(0deg) translateZ(30px); }
	.cube-face.back { transform: rotateY(180deg) translateZ(30px); }
	.cube-face.right { transform: rotateY(90deg) translateZ(30px); }
	.cube-face.left { transform: rotateY(-90deg) translateZ(30px); }
	.cube-face.top { transform: rotateX(90deg) translateZ(30px); }
	.cube-face.bottom { transform: rotateX(-90deg) translateZ(30px); }

	@keyframes rotate3D {
		0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
		100% { transform: rotateX(360deg) rotateY(360deg) rotateZ(360deg); }
	}

	/* 3D Sphere */
	.sphere-3d {
		position: relative;
		width: 50px;
		height: 50px;
		transform-style: preserve-3d;
		animation: sphereRotate 6s linear infinite;
	}

	.sphere-surface {
		position: absolute;
		width: 50px;
		height: 50px;
		background: radial-gradient(circle at 30% 30%, rgba(139, 92, 246, 0.9), rgba(6, 182, 212, 0.7));
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.2rem;
		box-shadow: 
			0 0 20px rgba(139, 92, 246, 0.5),
			inset 0 0 20px rgba(255, 255, 255, 0.2);
		animation: spherePulse 3s ease-in-out infinite;
	}

	@keyframes sphereRotate {
		0% { transform: rotateX(0deg) rotateY(0deg); }
		100% { transform: rotateX(360deg) rotateY(360deg); }
	}

	@keyframes spherePulse {
		0%, 100% { transform: scale(1); }
		50% { transform: scale(1.1); }
	}

	/* 3D Pyramid */
	.pyramid-3d {
		position: relative;
		width: 40px;
		height: 40px;
		transform-style: preserve-3d;
		animation: pyramidFloat 5s ease-in-out infinite;
	}

	.pyramid-face {
		position: absolute;
		width: 40px;
		height: 40px;
		background: linear-gradient(135deg, rgba(245, 158, 11, 0.8), rgba(239, 68, 68, 0.8));
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1rem;
		font-weight: bold;
		color: white;
		backdrop-filter: blur(10px);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
	}

	.pyramid-face.face-1 { transform: rotateY(0deg) translateZ(20px); }
	.pyramid-face.face-2 { transform: rotateY(90deg) translateZ(20px); }
	.pyramid-face.face-3 { transform: rotateY(180deg) translateZ(20px); }
	.pyramid-face.face-4 { transform: rotateY(270deg) translateZ(20px); }

	@keyframes pyramidFloat {
		0%, 100% { transform: translateY(0px) rotateX(0deg); }
		50% { transform: translateY(-15px) rotateX(10deg); }
	}

	/* Interactive Particle System */
	.particle-system {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}

	.particle {
		position: absolute;
		width: 4px;
		height: 4px;
		background: radial-gradient(circle, rgba(139, 92, 246, 0.8), transparent);
		border-radius: 50%;
		animation: particleFloat var(--duration) ease-in-out infinite;
		animation-delay: var(--delay);
	}

	.particle:nth-child(1) { top: 10%; left: 20%; }
	.particle:nth-child(2) { top: 30%; right: 25%; }
	.particle:nth-child(3) { top: 70%; left: 15%; }
	.particle:nth-child(4) { top: 50%; right: 20%; }
	.particle:nth-child(5) { top: 20%; left: 60%; }
	.particle:nth-child(6) { top: 80%; right: 40%; }

	@keyframes particleFloat {
		0%, 100% { 
			transform: translateY(0px) scale(1);
			opacity: 0.6;
		}
		50% { 
			transform: translateY(-30px) scale(1.2);
			opacity: 1;
		}
	}

	/* Floating Code Blocks */
	.floating-code-block {
		position: absolute;
		background: rgba(15, 23, 42, 0.9);
		border: 1px solid rgba(139, 92, 246, 0.3);
		border-radius: 8px;
		padding: 0.5rem 1rem;
		backdrop-filter: blur(10px);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
		animation: codeFloat 4s ease-in-out infinite;
		transform-style: preserve-3d;
	}

	.floating-code-block.code-1 {
		top: 15%;
		right: 20%;
		animation-delay: 0s;
	}

	.floating-code-block.code-2 {
		top: 45%;
		left: 5%;
		animation-delay: 1.5s;
	}

	.floating-code-block.code-3 {
		top: 75%;
		right: 10%;
		animation-delay: 3s;
	}

	.code-content {
		font-family: 'Fira Code', monospace;
		font-size: 0.8rem;
		color: #e0e0e0;
	}

	.keyword { color: #569cd6; font-weight: 600; }
	.variable { color: #9cdcfe; }
	.string { color: #ce9178; }
	.function { color: #dcdcaa; }
	.operator { color: #d4d4d4; }
	.punctuation { color: #d4d4d4; }

	@keyframes codeFloat {
		0%, 100% { 
			transform: translateY(0px) rotateX(0deg);
		}
		50% { 
			transform: translateY(-10px) rotateX(5deg);
		}
	}

	/* Holographic Grid */
	.holographic-grid {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		opacity: 0.3;
	}

	.grid-line {
		position: absolute;
		background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.5), transparent);
		animation: gridPulse 3s ease-in-out infinite;
	}

	.grid-line.horizontal {
		width: 100%;
		height: 1px;
	}

	.grid-line.vertical {
		width: 1px;
		height: 100%;
	}

	.grid-line.line-1 { top: 25%; animation-delay: 0s; }
	.grid-line.line-2 { top: 50%; animation-delay: 1s; }
	.grid-line.line-3 { top: 75%; animation-delay: 2s; }
	.grid-line.vertical.line-1 { left: 25%; animation-delay: 0.5s; }
	.grid-line.vertical.line-2 { left: 50%; animation-delay: 1.5s; }
	.grid-line.vertical.line-3 { left: 75%; animation-delay: 2.5s; }

	@keyframes gridPulse {
		0%, 100% { opacity: 0.3; }
		50% { opacity: 0.8; }
	}

	/* Interactive Cursor Trail */
	.cursor-trail {
		position: absolute;
		width: 20px;
		height: 20px;
		background: radial-gradient(circle, rgba(139, 92, 246, 0.6), transparent);
		border-radius: 50%;
		pointer-events: none;
		animation: cursorTrail 2s ease-out infinite;
	}

	@keyframes cursorTrail {
		0% { 
			transform: scale(0);
			opacity: 1;
		}
		100% { 
			transform: scale(3);
			opacity: 0;
		}
	}

	.hero-title {
		font-size: 3.5rem;
		font-weight: 800;
		color: #ffffff;
		line-height: 1.1;
		margin-bottom: 1.5rem;
		text-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
	}

	.hero-description {
		font-size: 1.25rem;
		color: #cbd5e1;
		line-height: 1.6;
		margin-bottom: 2.5rem;
		max-width: 500px;
		margin-left: auto;
		margin-right: auto;
	}

	.hero-button {
		display: inline-flex;
		align-items: center;
		padding: 1rem 2rem;
		background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
		border: none;
		border-radius: 12px;
		color: #ffffff;
		font-size: 1.1rem;
		font-weight: 600;
		text-decoration: none;
		transition: all 0.3s ease;
		cursor: pointer;
		box-shadow: 0 8px 24px rgba(139, 92, 246, 0.3);
	}

	.hero-button:hover {
		transform: translateY(-2px);
		box-shadow: 0 12px 32px rgba(139, 92, 246, 0.4);
	}


	.earth-background {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 1;
		cursor: none;
		overflow: hidden;
		background: transparent;
	}

	.earth-background::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: radial-gradient(ellipse at 80% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 60%);
		z-index: 1;
	}

	/* Earth Container */
	.earth-container {
		position: absolute;
		top: 50%;
		right: 10%;
		transform: translateY(-50%);
		width: 400px;
		height: 400px;
		z-index: 3;
	}

	/* Earth Planet */
	.earth {
		position: relative;
		width: 100%;
		height: 100%;
		border-radius: 50%;
		background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 30%, #06b6d4 60%, #10b981 100%);
		box-shadow: 
			inset -20px -20px 50px rgba(0, 0, 0, 0.5),
			0 0 50px rgba(59, 130, 246, 0.3),
			0 0 100px rgba(6, 182, 212, 0.2);
		animation: earthRotate 20s linear infinite;
		overflow: hidden;
	}

	/* Earth Surface */
	.earth-surface {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		border-radius: 50%;
		background: 
			radial-gradient(circle at 30% 30%, rgba(34, 197, 94, 0.8) 0%, transparent 50%),
			radial-gradient(circle at 70% 20%, rgba(34, 197, 94, 0.6) 0%, transparent 40%),
			radial-gradient(circle at 20% 70%, rgba(34, 197, 94, 0.7) 0%, transparent 45%),
			radial-gradient(circle at 80% 80%, rgba(34, 197, 94, 0.5) 0%, transparent 35%);
	}

	/* Continents */
	.continent {
		position: absolute;
		background: rgba(34, 197, 94, 0.8);
		border-radius: 50%;
		animation: continentFloat 15s ease-in-out infinite;
	}

	.continent-1 {
		top: 20%;
		left: 30%;
		width: 60px;
		height: 40px;
		animation-delay: 0s;
	}

	.continent-2 {
		top: 60%;
		left: 20%;
		width: 80px;
		height: 50px;
		animation-delay: 2s;
	}

	.continent-3 {
		top: 40%;
		right: 25%;
		width: 70px;
		height: 45px;
		animation-delay: 4s;
	}

	.continent-4 {
		top: 70%;
		right: 15%;
		width: 50px;
		height: 35px;
		animation-delay: 6s;
	}

	.continent-5 {
		top: 10%;
		right: 40%;
		width: 40px;
		height: 30px;
		animation-delay: 8s;
	}

	.continent-6 {
		top: 80%;
		left: 50%;
		width: 55px;
		height: 40px;
		animation-delay: 10s;
	}

	/* Earth Atmosphere */
	.earth-atmosphere {
		position: absolute;
		top: -10px;
		left: -10px;
		width: calc(100% + 20px);
		height: calc(100% + 20px);
		border-radius: 50%;
		background: radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.3) 0%, transparent 70%);
		animation: atmosphereGlow 8s ease-in-out infinite;
	}

	/* Earth Shine */
	.earth-shine {
		position: absolute;
		top: 20%;
		left: 20%;
		width: 40%;
		height: 40%;
		background: radial-gradient(ellipse at center, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.4) 30%, transparent 70%);
		border-radius: 50%;
		animation: shineRotate 10s linear infinite;
		filter: blur(1px);
	}

	/* Orbiting Satellites */
	.satellites {
		position: absolute;
		top: 50%;
		right: 10%;
		transform: translateY(-50%);
		width: 500px;
		height: 500px;
		z-index: 4;
	}

	.satellite {
		position: absolute;
		width: 8px;
		height: 8px;
		animation: satelliteOrbit 12s linear infinite;
	}

	.satellite-1 {
		animation-delay: 0s;
	}

	.satellite-2 {
		animation-delay: 6s;
	}

	.satellite-body {
		width: 100%;
		height: 100%;
		background: #8b5cf6;
		border-radius: 50%;
		box-shadow: 0 0 10px rgba(139, 92, 246, 0.8);
	}

	.satellite-solar-panel {
		position: absolute;
		top: -2px;
		left: -2px;
		width: 12px;
		height: 4px;
		background: linear-gradient(90deg, #fbbf24, #f59e0b);
		border-radius: 2px;
		box-shadow: 0 0 5px rgba(251, 191, 36, 0.6);
	}

	/* Stars Background */
	.stars {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 2;
	}

	.star {
		position: absolute;
		width: 2px;
		height: 2px;
		background: #ffffff;
		border-radius: 50%;
		animation: starTwinkle 3s ease-in-out infinite;
		box-shadow: 0 0 6px rgba(255, 255, 255, 0.8);
	}

	.star-1 { top: 10%; left: 15%; animation-delay: 0s; }
	.star-2 { top: 20%; right: 20%; animation-delay: 0.5s; }
	.star-3 { top: 30%; left: 80%; animation-delay: 1s; }
	.star-4 { top: 60%; left: 10%; animation-delay: 1.5s; }
	.star-5 { top: 70%; right: 15%; animation-delay: 2s; }
	.star-6 { top: 80%; left: 70%; animation-delay: 2.5s; }
	.star-7 { top: 15%; left: 60%; animation-delay: 3s; }
	.star-8 { top: 85%; right: 40%; animation-delay: 3.5s; }
	.star-9 { top: 25%; left: 5%; animation-delay: 4s; }
	.star-10 { top: 45%; right: 5%; animation-delay: 4.5s; }
	.star-11 { top: 75%; left: 50%; animation-delay: 5s; }
	.star-12 { top: 5%; right: 60%; animation-delay: 5.5s; }

	/* Floating Tech Icons */
	.floating-icons {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 3;
		pointer-events: none;
	}

	.tech-icon {
		position: absolute;
		width: 40px;
		height: 40px;
		color: #ec4899;
		opacity: 0.7;
		animation: techFloat 6s ease-in-out infinite;
		animation-delay: var(--delay);
		transition: all 0.3s ease;
	}

	.tech-icon svg {
		width: 100%;
		height: 100%;
		filter: drop-shadow(0 0 10px rgba(236, 72, 153, 0.5));
	}

	.tech-icon.icon-1 {
		top: 20%;
		left: 10%;
		animation-delay: 0s;
	}

	.tech-icon.icon-2 {
		top: 60%;
		left: 5%;
		animation-delay: 1.5s;
	}

	.tech-icon.icon-3 {
		top: 30%;
		right: 15%;
		animation-delay: 3s;
	}

	.tech-icon.icon-4 {
		top: 70%;
		right: 10%;
		animation-delay: 4.5s;
	}

	.tech-icon:hover {
		transform: scale(1.2);
		opacity: 1;
		color: #f472b6;
	}

	.tech-icon {
		position: relative;
		overflow: hidden;
	}

	.icon-ripple {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 0;
		height: 0;
		background: rgba(236, 72, 153, 0.3);
		border-radius: 50%;
		transform: translate(-50%, -50%);
		transition: all 0.6s ease;
		pointer-events: none;
	}

	.icon-ripple.active {
		width: 80px;
		height: 80px;
		opacity: 0;
	}

	/* Data Streams */
	.data-streams {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 2;
		pointer-events: none;
	}

	.data-stream {
		position: absolute;
		width: 2px;
		height: 100px;
		background: linear-gradient(to bottom, transparent, #ec4899, transparent);
		animation: dataFlow 3s linear infinite;
		opacity: 0.6;
	}

	.stream-1 {
		top: 10%;
		left: 20%;
		animation-delay: 0s;
	}

	.stream-2 {
		top: 30%;
		right: 25%;
		animation-delay: 0.8s;
	}

	.stream-3 {
		top: 60%;
		left: 15%;
		animation-delay: 1.6s;
	}

	.stream-4 {
		top: 80%;
		right: 20%;
		animation-delay: 2.4s;
	}

	/* Pulse Rings */
	.pulse-rings {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 1;
		pointer-events: none;
	}

	.pulse-ring {
		position: absolute;
		border: 2px solid rgba(236, 72, 153, 0.3);
		border-radius: 50%;
		animation: pulseRing 4s ease-in-out infinite;
	}

	.ring-1 {
		top: 25%;
		left: 30%;
		width: 60px;
		height: 60px;
		animation-delay: 0s;
	}

	.ring-2 {
		top: 55%;
		right: 35%;
		width: 80px;
		height: 80px;
		animation-delay: 1.3s;
	}

	.ring-3 {
		top: 75%;
		left: 20%;
		width: 40px;
		height: 40px;
		animation-delay: 2.6s;
	}

	/* Floating Numbers */
	.floating-numbers {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 3;
		pointer-events: none;
	}

	.number {
		position: absolute;
		font-family: 'Courier New', monospace;
		font-size: 0.8rem;
		font-weight: bold;
		color: #ec4899;
		opacity: 0.7;
		animation: numberFloat 5s ease-in-out infinite;
		text-shadow: 0 0 10px rgba(236, 72, 153, 0.5);
	}

	.number-1 {
		top: 15%;
		left: 25%;
		animation-delay: 0s;
	}

	.number-2 {
		top: 35%;
		right: 30%;
		animation-delay: 1s;
	}

	.number-3 {
		top: 65%;
		left: 10%;
		animation-delay: 2s;
	}

	.number-4 {
		top: 85%;
		right: 15%;
		animation-delay: 3s;
	}

	.number-5 {
		top: 45%;
		left: 50%;
		animation-delay: 4s;
	}

	/* Sound Waves */
	.sound-waves {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 2;
		pointer-events: none;
	}

	.wave {
		position: absolute;
		height: 2px;
		background: linear-gradient(90deg, transparent, #ec4899, transparent);
		animation: soundWave 2s ease-in-out infinite;
		opacity: 0.6;
	}

	.wave-1 {
		top: 20%;
		left: 10%;
		width: 100px;
		animation-delay: 0s;
	}

	.wave-2 {
		top: 40%;
		right: 15%;
		width: 80px;
		animation-delay: 0.4s;
	}

	.wave-3 {
		top: 60%;
		left: 20%;
		width: 120px;
		animation-delay: 0.8s;
	}

	.wave-4 {
		top: 80%;
		right: 25%;
		width: 90px;
		animation-delay: 1.2s;
	}

	.wave-5 {
		top: 30%;
		left: 60%;
		width: 70px;
		animation-delay: 1.6s;
	}

	/* Glitch Effects */
	.glitch-effects {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 4;
		pointer-events: none;
	}

	.glitch-line {
		position: absolute;
		width: 100%;
		height: 1px;
		background: linear-gradient(90deg, transparent, #ec4899, transparent);
		animation: glitchLine 3s ease-in-out infinite;
		opacity: 0.8;
	}

	.glitch-1 {
		top: 25%;
		animation-delay: 0s;
	}

	.glitch-2 {
		top: 50%;
		animation-delay: 1s;
	}

	.glitch-3 {
		top: 75%;
		animation-delay: 2s;
	}

	/* Holographic Grid */
	.holographic-grid {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 1;
		pointer-events: none;
	}

	.grid-line {
		position: absolute;
		background: linear-gradient(90deg, transparent, rgba(236, 72, 153, 0.2), transparent);
		animation: gridPulse 4s ease-in-out infinite;
	}

	.grid-h-1, .grid-h-2, .grid-h-3 {
		width: 100%;
		height: 1px;
	}

	.grid-v-1, .grid-v-2, .grid-v-3 {
		height: 100%;
		width: 1px;
	}

	.grid-h-1 { top: 33%; animation-delay: 0s; }
	.grid-h-2 { top: 66%; animation-delay: 1.3s; }
	.grid-h-3 { top: 20%; animation-delay: 2.6s; }
	.grid-v-1 { left: 33%; animation-delay: 0.7s; }
	.grid-v-2 { left: 66%; animation-delay: 2s; }
	.grid-v-3 { left: 50%; animation-delay: 3.3s; }

	/* Floating Dots */
	.floating-dots {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 3;
		pointer-events: none;
	}

	.dot {
		position: absolute;
		width: 6px;
		height: 6px;
		background: #ec4899;
		border-radius: 50%;
		animation: dotFloat 6s ease-in-out infinite;
		box-shadow: 0 0 10px rgba(236, 72, 153, 0.6);
	}

	.dot-1 { top: 15%; left: 20%; animation-delay: 0s; }
	.dot-2 { top: 25%; right: 30%; animation-delay: 0.8s; }
	.dot-3 { top: 45%; left: 15%; animation-delay: 1.6s; }
	.dot-4 { top: 65%; right: 20%; animation-delay: 2.4s; }
	.dot-5 { top: 35%; left: 70%; animation-delay: 3.2s; }
	.dot-6 { top: 55%; left: 80%; animation-delay: 4s; }
	.dot-7 { top: 75%; left: 60%; animation-delay: 4.8s; }
	.dot-8 { top: 85%; left: 40%; animation-delay: 5.6s; }

	/* Energy Orbs */
	.energy-orbs {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 2;
		pointer-events: none;
	}

	.orb {
		position: absolute;
		width: 20px;
		height: 20px;
		background: radial-gradient(circle, #ec4899, transparent);
		border-radius: 50%;
		animation: orbFloat 8s ease-in-out infinite;
		box-shadow: 0 0 20px rgba(236, 72, 153, 0.8);
	}

	.orb-1 {
		top: 30%;
		left: 25%;
		animation-delay: 0s;
	}

	.orb-2 {
		top: 60%;
		right: 35%;
		animation-delay: 2.7s;
	}

	.orb-3 {
		top: 80%;
		left: 45%;
		animation-delay: 5.4s;
	}

	/* Neural Network Lines */
	.neural-network {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 2;
		pointer-events: none;
	}

	.connection {
		position: absolute;
		height: 1px;
		background: linear-gradient(90deg, transparent, #ec4899, transparent);
		animation: neuralPulse 3s ease-in-out infinite;
		opacity: 0.5;
	}

	.connection-1 {
		top: 20%;
		left: 10%;
		width: 80px;
		transform: rotate(15deg);
		animation-delay: 0s;
	}

	.connection-2 {
		top: 40%;
		right: 20%;
		width: 60px;
		transform: rotate(-25deg);
		animation-delay: 0.6s;
	}

	.connection-3 {
		top: 60%;
		left: 30%;
		width: 100px;
		transform: rotate(45deg);
		animation-delay: 1.2s;
	}

	.connection-4 {
		top: 80%;
		right: 30%;
		width: 70px;
		transform: rotate(-15deg);
		animation-delay: 1.8s;
	}

	.connection-5 {
		top: 50%;
		left: 50%;
		width: 90px;
		transform: rotate(30deg);
		animation-delay: 2.4s;
	}

	/* Holographic Text */
	.holographic-text {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 3;
		pointer-events: none;
	}

	.holo-text {
		position: absolute;
		font-family: 'Courier New', monospace;
		font-size: 0.7rem;
		font-weight: bold;
		color: #ec4899;
		opacity: 0.6;
		animation: holoGlow 4s ease-in-out infinite;
		text-shadow: 0 0 15px rgba(236, 72, 153, 0.8);
	}

	.holo-text:nth-child(1) {
		top: 10%;
		left: 5%;
		animation-delay: 0s;
	}

	.holo-text:nth-child(2) {
		top: 50%;
		right: 10%;
		animation-delay: 1.3s;
	}

	.holo-text:nth-child(3) {
		top: 90%;
		left: 15%;
		animation-delay: 2.6s;
	}

	.main-cloud {
		position: absolute;
		top: 10%;
		left: 50%;
		transform: translateX(-50%);
		width: 400px;
		height: 200px;
		background: linear-gradient(135deg, #ffffff 0%, #e0e7ff 50%, #c7d2fe 100%);
		border-radius: 200px 200px 100px 100px;
		box-shadow: 0 20px 60px rgba(139, 92, 246, 0.3);
		animation: cloudFloat 6s ease-in-out infinite;
		z-index: 2;
		transition: all 0.3s ease;
		cursor: pointer;
	}

	.main-cloud.cloud-hover {
		transform: translateX(-50%) scale(1.05);
		box-shadow: 0 30px 80px rgba(139, 92, 246, 0.5);
	}

	/* Cloud Content */
	.cloud-content {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		text-align: center;
		z-index: 4;
		pointer-events: none;
	}

	.cloud-text {
		font-size: 2rem;
		font-weight: 800;
		color: #1e293b;
		margin-bottom: 0.25rem;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
	}

	.cloud-subtext {
		font-size: 1rem;
		font-weight: 600;
		color: #475569;
		opacity: 0.8;
	}

	/* Cloud Particles */
	.cloud-particles {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 3;
		pointer-events: none;
	}

	.particle {
		position: absolute;
		width: 4px;
		height: 4px;
		background: #ec4899;
		border-radius: 50%;
		opacity: 0.6;
		animation: particleFloat 3s ease-in-out infinite;
	}

	.particle-1 {
		top: 20%;
		left: 20%;
		animation-delay: 0s;
	}

	.particle-2 {
		top: 30%;
		right: 25%;
		animation-delay: 0.5s;
	}

	.particle-3 {
		top: 60%;
		left: 30%;
		animation-delay: 1s;
	}

	.particle-4 {
		top: 70%;
		right: 20%;
		animation-delay: 1.5s;
	}

	.particle-5 {
		top: 40%;
		left: 50%;
		animation-delay: 2s;
	}

	.cloud-glow {
		position: absolute;
		bottom: -20px;
		left: 50%;
		transform: translateX(-50%);
		width: 300px;
		height: 100px;
		background: radial-gradient(ellipse, rgba(236, 72, 153, 0.6) 0%, rgba(139, 92, 246, 0.4) 50%, transparent 100%);
		border-radius: 50%;
		animation: glowPulse 3s ease-in-out infinite;
	}

	.light-rays {
		position: absolute;
		bottom: -100px;
		left: 50%;
		transform: translateX(-50%);
		width: 300px;
		height: 400px;
	}

	.ray {
		position: absolute;
		width: 3px;
		height: 200px;
		background: linear-gradient(to bottom, rgba(236, 72, 153, 0.8) 0%, rgba(139, 92, 246, 0.6) 50%, transparent 100%);
		border-radius: 2px;
		animation: rayFall 2s ease-in-out infinite;
	}

	.ray-1 { left: 10%; animation-delay: 0s; }
	.ray-2 { left: 20%; animation-delay: 0.1s; }
	.ray-3 { left: 30%; animation-delay: 0.2s; }
	.ray-4 { left: 40%; animation-delay: 0.3s; }
	.ray-5 { left: 50%; animation-delay: 0.4s; }
	.ray-6 { left: 60%; animation-delay: 0.5s; }
	.ray-7 { left: 70%; animation-delay: 0.6s; }
	.ray-8 { left: 80%; animation-delay: 0.7s; }
	.ray-9 { left: 90%; animation-delay: 0.8s; }
	.ray-10 { left: 15%; animation-delay: 0.9s; }
	.ray-11 { left: 35%; animation-delay: 1s; }
	.ray-12 { left: 75%; animation-delay: 1.1s; }

	.small-cloud {
		position: absolute;
		width: 120px;
		height: 60px;
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(224, 231, 255, 0.6) 100%);
		border-radius: 60px 60px 30px 30px;
		box-shadow: 0 10px 30px rgba(139, 92, 246, 0.2);
		animation: smallCloudFloat 8s ease-in-out infinite;
		transition: all 0.3s ease;
		cursor: pointer;
	}

	.small-cloud.cloud-hover {
		transform: scale(1.1);
		box-shadow: 0 15px 40px rgba(139, 92, 246, 0.4);
	}

	.small-cloud-glow {
		position: absolute;
		bottom: -10px;
		left: 50%;
		transform: translateX(-50%);
		width: 80px;
		height: 20px;
		background: radial-gradient(ellipse, rgba(236, 72, 153, 0.3) 0%, transparent 70%);
		border-radius: 50%;
		animation: glowPulse 2s ease-in-out infinite;
		z-index: -1;
	}

	/* Interactive Cursor Glow */
	.cursor-glow {
		position: absolute;
		width: 100px;
		height: 100px;
		background: radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, transparent 70%);
		border-radius: 50%;
		transform: translate(-50%, -50%);
		pointer-events: none;
		z-index: 5;
		opacity: 0;
		transition: opacity 0.3s ease;
	}

	.cursor-glow.active {
		opacity: 1;
		animation: cursorPulse 1s ease-in-out infinite;
	}

	.cloud-left {
		bottom: 20%;
		left: 10%;
		animation-delay: 2s;
	}

	.cloud-right {
		bottom: 15%;
		right: 15%;
		animation-delay: 4s;
	}


	/* Animations */
	@keyframes cloudFloat {
		0%, 100% { transform: translateX(-50%) translateY(0px); }
		50% { transform: translateX(-50%) translateY(-20px); }
	}

	@keyframes glowPulse {
		0%, 100% { opacity: 0.6; transform: translateX(-50%) scale(1); }
		50% { opacity: 0.8; transform: translateX(-50%) scale(1.1); }
	}

	@keyframes rayFall {
		0% { opacity: 0; transform: translateY(-20px); }
		50% { opacity: 1; transform: translateY(0px); }
		100% { opacity: 0; transform: translateY(20px); }
	}

	@keyframes smallCloudFloat {
		0%, 100% { transform: translateY(0px) translateX(0px); }
		33% { transform: translateY(-10px) translateX(5px); }
		66% { transform: translateY(5px) translateX(-5px); }
	}

	@keyframes techFloat {
		0%, 100% { transform: translateY(0px) rotate(0deg); }
		25% { transform: translateY(-15px) rotate(5deg); }
		50% { transform: translateY(-10px) rotate(-3deg); }
		75% { transform: translateY(-20px) rotate(3deg); }
	}

	@keyframes particleFloat {
		0%, 100% { transform: translateY(0px) scale(1); opacity: 0.6; }
		50% { transform: translateY(-20px) scale(1.2); opacity: 1; }
	}

	@keyframes cursorPulse {
		0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.2; }
		50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.4; }
	}

	@keyframes dataFlow {
		0% { transform: translateY(-100px); opacity: 0; }
		10% { opacity: 0.6; }
		90% { opacity: 0.6; }
		100% { transform: translateY(100vh); opacity: 0; }
	}

	@keyframes pulseRing {
		0% { transform: scale(0.5); opacity: 0.8; }
		50% { transform: scale(1.2); opacity: 0.3; }
		100% { transform: scale(2); opacity: 0; }
	}

	@keyframes numberFloat {
		0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
		25% { transform: translateY(-10px) rotate(2deg); opacity: 1; }
		50% { transform: translateY(-5px) rotate(-1deg); opacity: 0.8; }
		75% { transform: translateY(-15px) rotate(1deg); opacity: 0.9; }
	}

	@keyframes soundWave {
		0%, 100% { transform: scaleX(0); opacity: 0; }
		50% { transform: scaleX(1); opacity: 0.6; }
	}

	@keyframes glitchLine {
		0%, 100% { opacity: 0; transform: translateX(-100%); }
		10%, 90% { opacity: 0.8; transform: translateX(0%); }
		50% { opacity: 1; transform: translateX(0%); }
	}

	@keyframes gridPulse {
		0%, 100% { opacity: 0.1; }
		50% { opacity: 0.3; }
	}

	@keyframes dotFloat {
		0%, 100% { transform: translateY(0px) scale(1); opacity: 0.6; }
		25% { transform: translateY(-15px) scale(1.2); opacity: 1; }
		50% { transform: translateY(-10px) scale(0.8); opacity: 0.8; }
		75% { transform: translateY(-20px) scale(1.1); opacity: 0.9; }
	}

	@keyframes orbFloat {
		0%, 100% { transform: translateY(0px) translateX(0px) scale(1); opacity: 0.8; }
		25% { transform: translateY(-20px) translateX(10px) scale(1.2); opacity: 1; }
		50% { transform: translateY(-10px) translateX(-5px) scale(0.9); opacity: 0.9; }
		75% { transform: translateY(-25px) translateX(5px) scale(1.1); opacity: 0.95; }
	}

	@keyframes neuralPulse {
		0%, 100% { opacity: 0.3; transform: scaleX(0.5); }
		50% { opacity: 0.7; transform: scaleX(1); }
	}

	@keyframes holoGlow {
		0%, 100% { opacity: 0.4; text-shadow: 0 0 10px rgba(236, 72, 153, 0.5); }
		50% { opacity: 0.8; text-shadow: 0 0 20px rgba(236, 72, 153, 1); }
	}

	/* Earth Scene Animations */
	@keyframes earthRotate {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}

	@keyframes continentFloat {
		0%, 100% { transform: translateY(0px) scale(1); opacity: 0.8; }
		25% { transform: translateY(-5px) scale(1.05); opacity: 1; }
		50% { transform: translateY(-2px) scale(0.95); opacity: 0.9; }
		75% { transform: translateY(-8px) scale(1.02); opacity: 0.95; }
	}

	@keyframes atmosphereGlow {
		0%, 100% { opacity: 0.3; transform: scale(1); }
		50% { opacity: 0.6; transform: scale(1.05); }
	}

	@keyframes shineRotate {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}

	@keyframes satelliteOrbit {
		0% { transform: rotate(0deg) translateX(250px) rotate(0deg); }
		100% { transform: rotate(360deg) translateX(250px) rotate(-360deg); }
	}

	@keyframes starTwinkle {
		0%, 100% { opacity: 0.3; transform: scale(1); }
		50% { opacity: 1; transform: scale(1.2); }
	}

	/* Compact Editor Animations */
	@keyframes livePulse {
		0%, 100% { 
			opacity: 1; 
			transform: scale(1);
			box-shadow: 0 0 10px rgba(34, 197, 94, 0.6);
		}
		50% { 
			opacity: 0.7; 
			transform: scale(1.1);
			box-shadow: 0 0 15px rgba(34, 197, 94, 0.8);
		}
	}

	@keyframes typingBlink {
		0%, 50% { opacity: 1; }
		51%, 100% { opacity: 0; }
	}

	@keyframes typingPulse {
		0%, 100% { 
			opacity: 0.6; 
			transform: scale(1);
		}
		50% { 
			opacity: 1; 
			transform: scale(1.2);
		}
	}

	@keyframes editingPulse {
		0%, 100% { 
			opacity: 0.7; 
			transform: scale(1);
		}
		50% { 
			opacity: 1; 
			transform: scale(1.1);
		}
	}

	@keyframes onlinePulse {
		0%, 100% { 
			opacity: 0.8; 
			transform: scale(1);
		}
		50% { 
			opacity: 1; 
			transform: scale(1.05);
		}
	}


	.quote-icon {
		font-size: 4rem;
		color: #a855f7;
		margin-bottom: 1rem;
		opacity: 0.8;
	}


	@media (max-width: 1024px) {
		.hero-container {
			grid-template-columns: 1fr;
			gap: 3rem;
			text-align: center;
		}

		.hero-right {
			height: 400px;
			margin-top: 70px;
		}

		.hero-title {
			font-size: 2.5rem;
		}
	}

	@media (max-width: 768px) {
		.hero-container {
			padding: 0 1rem;
		}

		.hero-title {
			font-size: 2rem;
		}

		.hero-description {
			font-size: 1rem;
		}
	}

	/* Cloud Responsive */
	@media (max-width: 1024px) {
		.main-cloud {
			width: 300px;
			height: 150px;
		}

		.cloud-glow {
			width: 250px;
			height: 80px;
		}

		.light-rays {
			width: 250px;
			height: 300px;
		}

		.tech-icon {
			width: 30px;
			height: 30px;
		}

		.cloud-text {
			font-size: 1.5rem;
		}

		.cloud-subtext {
			font-size: 0.8rem;
		}

		.data-stream {
			height: 80px;
		}

		.pulse-ring {
			width: 40px;
			height: 40px;
		}

		.number {
			font-size: 0.7rem;
		}

		.wave {
			height: 1px;
		}

		.dot {
			width: 4px;
			height: 4px;
		}

		.orb {
			width: 15px;
			height: 15px;
		}

		.connection {
			height: 1px;
		}

		.holo-text {
			font-size: 0.6rem;
		}
	}

	@media (max-width: 768px) {
		.main-cloud {
			width: 250px;
			height: 120px;
		}

		.cloud-glow {
			width: 200px;
			height: 60px;
		}

		.light-rays {
			width: 200px;
			height: 250px;
		}

		.ray {
			width: 2px;
			height: 150px;
		}

		.small-cloud {
			width: 80px;
			height: 40px;
		}

		.tech-icon {
			width: 25px;
			height: 25px;
		}

		.cloud-text {
			font-size: 1.2rem;
		}

		.cloud-subtext {
			font-size: 0.7rem;
		}

		.cursor-glow {
			width: 80px;
			height: 80px;
		}

		.data-stream {
			height: 60px;
			width: 1px;
		}

		.pulse-ring {
			width: 30px;
			height: 30px;
		}

		.number {
			font-size: 0.6rem;
		}

		.icon-ripple.active {
			width: 60px;
			height: 60px;
		}

		.wave {
			height: 1px;
		}

		.wave-1, .wave-2, .wave-3, .wave-4, .wave-5 {
			width: 50px;
		}

		.dot {
			width: 3px;
			height: 3px;
		}

		.orb {
			width: 12px;
			height: 12px;
		}

		.connection {
			height: 1px;
		}

		.connection-1, .connection-2, .connection-3, .connection-4, .connection-5 {
			width: 40px;
		}

		.holo-text {
			font-size: 0.5rem;
		}
	}





	.dashboard-panel {
		position: absolute;
		background: rgba(15, 23, 42, 0.8);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 12px;
		backdrop-filter: blur(20px);
		transition: all 0.3s ease;
		overflow: hidden;
	}



	.panel-header {
		display: flex;
		align-items: center;
		padding: 0.75rem 1rem;
		background: rgba(139, 92, 246, 0.1);
		border-bottom: 1px solid rgba(139, 92, 246, 0.2);
	}

	.window-controls {
		display: flex;
		gap: 0.5rem;
		margin-right: 1rem;
	}

	.control {
		width: 12px;
		height: 12px;
		border-radius: 50%;
	}

	.control.red { background: #ef4444; }
	.control.yellow { background: #f59e0b; }
	.control.green { background: #10b981; }

	.panel-title {
		font-size: 0.875rem;
		font-weight: 600;
		color: #e2e8f0;
	}

	.code-editor {
		top: 30px;
		left: 30px;
		width: 280px;
		height: 180px;
		z-index: 10;
	}

	.code-content {
		padding: 1rem;
		font-family: 'Fira Code', monospace;
		font-size: 0.875rem;
		line-height: 1.5;
		color: #e2e8f0;
	}

	.terminal {
		top: 240px;
		left: 30px;
		width: 260px;
		height: 140px;
		z-index: 8;
	}

	.terminal-content {
		padding: 1rem;
		font-family: 'Fira Code', monospace;
		font-size: 0.875rem;
		line-height: 1.6;
	}

	.terminal-line {
		margin-bottom: 0.5rem;
	}

	.prompt {
		color: #10b981;
		margin-right: 0.5rem;
	}

	.command {
		color: #e2e8f0;
	}




	@media (max-width: 768px) {
		.hero-container {
			padding: 0 1rem;
		}

		.glitch-text {
			font-size: 2rem;
		}

		.hero-subtext {
			font-size: 1rem;
		}
	}

	/* Name Section Styles */
	.name-section {
		min-height: 100vh;
		background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
		position: relative;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.name-section::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			radial-gradient(circle at 30% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
			radial-gradient(circle at 70% 80%, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
			radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 70%);
		pointer-events: none;
	}

	.name-container {
		position: relative;
		z-index: 2;
		text-align: center;
		max-width: 1200px;
		padding: 0 2rem;
	}

	.name-content {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 4rem;
		align-items: center;
		margin-bottom: 4rem;
	}

	.name-wrapper {
		text-align: left;
	}

	.main-name {
		font-size: 4.5rem;
		font-weight: 900;
		line-height: 1.1;
		margin-bottom: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.name-part {
		display: block;
		background: linear-gradient(135deg, #8b5cf6, #6366f1, #a855f7);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		text-shadow: 0 0 40px rgba(139, 92, 246, 0.3);
		animation: nameGlow 3s ease-in-out infinite alternate;
		position: relative;
	}

	.name-part:first-child {
		animation-delay: 0s;
	}

	.name-part:last-child {
		animation-delay: 0.5s;
	}

	@keyframes nameGlow {
		0% {
			filter: brightness(1) drop-shadow(0 0 20px rgba(139, 92, 246, 0.3));
		}
		100% {
			filter: brightness(1.2) drop-shadow(0 0 30px rgba(139, 92, 246, 0.6));
		}
	}

	.name-subtitle {
		margin-bottom: 1.5rem;
	}

	.typewriter-text {
		font-size: 1.8rem;
		font-weight: 600;
		color: #e2e8f0;
		border-right: 3px solid #8b5cf6;
		animation: typewriter 3s steps(20) 1s 1 normal both, blink 1s infinite;
		white-space: nowrap;
		overflow: hidden;
		display: inline-block;
		width: 0;
	}

	@keyframes typewriter {
		from { width: 0; }
		to { width: 100%; }
	}

	@keyframes blink {
		0%, 50% { border-color: #8b5cf6; }
		51%, 100% { border-color: transparent; }
	}

	.name-description p {
		font-size: 1.2rem;
		color: #cbd5e1;
		line-height: 1.6;
		margin: 0;
		opacity: 0;
		animation: fadeInUp 1s ease-out 4s forwards;
	}

	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(20px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.name-visual {
		position: relative;
		height: 500px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.coding-workspace {
		position: relative;
		width: 100%;
		max-width: 900px;
		height: 500px;
		background: rgba(15, 23, 42, 0.95);
		border: 2px solid rgba(139, 92, 246, 0.3);
		border-radius: 16px;
		backdrop-filter: blur(20px);
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
		overflow: hidden;
		display: grid;
		grid-template-areas: 
			"tools editor right"
			"terminal terminal terminal";
		grid-template-columns: 90px 1fr 220px;
		grid-template-rows: 1fr 130px;
		gap: 2px;
		background: #1a1a1a;
		transition: all 0.3s ease;
	}

	.coding-workspace:hover {
		transform: translateY(-5px);
		box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
		border-color: rgba(139, 92, 246, 0.5);
	}

	/* Left Tools Panel */
	.tools-panel {
		grid-area: tools;
		background: #2d2d2d;
		padding: 1.5rem 0.75rem;
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		align-items: center;
		border-right: 1px solid #3a3a3a;
	}

	.tool-group {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		align-items: center;
	}

	.tool-btn {
		width: 45px;
		height: 45px;
		background: #3a3a3a;
		border: 1px solid #4a4a4a;
		border-radius: 10px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: all 0.3s ease;
		color: #888;
		position: relative;
		overflow: hidden;
	}

	.tool-btn::before {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.3), transparent);
		transition: left 0.5s ease;
	}

	.tool-btn:hover::before {
		left: 100%;
	}

	.tool-btn:hover {
		background: #4a4a4a;
		border-color: #8b5cf6;
		color: #8b5cf6;
		transform: scale(1.1) translateY(-2px);
		box-shadow: 0 5px 15px rgba(139, 92, 246, 0.3);
	}

	.tool-btn.active {
		background: #8b5cf6;
		border-color: #8b5cf6;
		color: white;
		box-shadow: 0 0 20px rgba(139, 92, 246, 0.6);
		transform: scale(1.05);
	}

	.tool-btn svg {
		width: 20px;
		height: 20px;
		position: relative;
		z-index: 2;
	}

	.tool-ripple {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 0;
		height: 0;
		background: rgba(139, 92, 246, 0.3);
		border-radius: 50%;
		transform: translate(-50%, -50%);
		transition: all 0.3s ease;
		pointer-events: none;
	}

	.tool-btn:active .tool-ripple {
		width: 60px;
		height: 60px;
		opacity: 0;
	}

	.file-browser {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		width: 100%;
	}

	.file-item {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.75rem 0.5rem;
		background: #3a3a3a;
		border-radius: 8px;
		cursor: pointer;
		transition: all 0.3s ease;
		color: #ccc;
		font-size: 0.85rem;
		position: relative;
		overflow: hidden;
		border: 1px solid transparent;
	}

	.file-item::before {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.2), transparent);
		transition: left 0.4s ease;
	}

	.file-item:hover::before {
		left: 100%;
	}

	.file-item:hover {
		background: #4a4a4a;
		color: #8b5cf6;
		transform: translateX(5px);
		border-color: rgba(139, 92, 246, 0.3);
		box-shadow: 0 2px 8px rgba(139, 92, 246, 0.2);
	}

	.file-item.active {
		background: #8b5cf6;
		color: white;
		border-color: #8b5cf6;
		box-shadow: 0 0 15px rgba(139, 92, 246, 0.4);
		transform: translateX(3px);
	}

	.file-item svg {
		width: 16px;
		height: 16px;
		position: relative;
		z-index: 2;
	}

	.file-ripple {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 0;
		height: 0;
		background: rgba(139, 92, 246, 0.2);
		border-radius: 50%;
		transform: translate(-50%, -50%);
		transition: all 0.3s ease;
		pointer-events: none;
	}

	.file-item:active .file-ripple {
		width: 100px;
		height: 100px;
		opacity: 0;
	}

	/* Main Code Editor */
	.code-editor {
		grid-area: editor;
		background: #1e1e1e;
		display: flex;
		flex-direction: column;
		border-right: 1px solid #3a3a3a;
	}

	/* Modern Real-Time Editor */
	.modern-editor {
		background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
		border-radius: 16px;
		box-shadow: 
			0 25px 50px rgba(0, 0, 0, 0.4),
			0 0 0 1px rgba(139, 92, 246, 0.3),
			inset 0 1px 0 rgba(255, 255, 255, 0.1);
		overflow: hidden;
		position: relative;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		max-width: 100%;
	}

	.modern-editor:hover {
		transform: translateY(-4px) scale(1.02);
		box-shadow: 
			0 35px 70px rgba(0, 0, 0, 0.5),
			0 0 0 1px rgba(139, 92, 246, 0.4),
			inset 0 1px 0 rgba(255, 255, 255, 0.15);
	}

	/* Editor Header */
	.modern-editor .editor-header {
		background: linear-gradient(135deg, #2d2d2d 0%, #3a3a3a 100%);
		padding: 1rem 1.5rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-bottom: 1px solid rgba(139, 92, 246, 0.2);
		position: relative;
	}

	.modern-editor .header-left {
		display: flex;
		align-items: center;
	}

	.modern-editor .file-tabs {
		display: flex;
		gap: 0.5rem;
	}

	.modern-editor .tab {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.75rem 1rem;
		background: rgba(139, 92, 246, 0.1);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 12px;
		color: #e0e0e0;
		font-size: 0.85rem;
		font-weight: 500;
		transition: all 0.3s ease;
		position: relative;
		overflow: hidden;
		cursor: pointer;
	}

	.modern-editor .tab.active {
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border-color: #8b5cf6;
		color: #ffffff;
		box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
		transform: translateY(-2px);
	}

	.modern-editor .file-icon {
		font-size: 1rem;
	}

	.modern-editor .file-name {
		font-family: 'Fira Code', 'Monaco', 'Consolas', monospace;
	}

	.modern-editor .tab-close {
		margin-left: 0.5rem;
		opacity: 0.7;
		transition: opacity 0.2s ease;
	}

	.modern-editor .tab:hover .tab-close {
		opacity: 1;
	}

	.modern-editor .header-right {
		display: flex;
		align-items: center;
		gap: 1.5rem;
	}

	.modern-editor .live-status {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		background: rgba(34, 197, 94, 0.1);
		padding: 0.5rem 1rem;
		border-radius: 25px;
		border: 1px solid rgba(34, 197, 94, 0.3);
	}

	.modern-editor .status-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		box-shadow: 0 0 15px rgba(34, 197, 94, 0.8);
	}

	.modern-editor .status-dot.live {
		background: #22c55e;
		animation: livePulse 2s ease-in-out infinite;
	}

	.modern-editor .live-status span {
		color: #22c55e;
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.5px;
	}

	.modern-editor .collaborators {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.modern-editor .user-avatar {
		width: 28px;
		height: 28px;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.75rem;
		font-weight: 600;
		color: #ffffff;
		border: 2px solid #1a1a1a;
		box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
		transition: transform 0.2s ease;
	}

	.modern-editor .user-avatar:hover {
		transform: scale(1.1);
	}

	.modern-editor .user-count {
		font-size: 0.7rem;
		color: #888;
		margin-left: 0.25rem;
	}

	/* Code Editor */
	.modern-editor .code-editor {
		display: flex;
		background: #1a1a1a;
		min-height: 200px;
	}

	.modern-editor .line-numbers {
		background: #2d2d2d;
		padding: 1rem 0.75rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		border-right: 1px solid #3a3a3a;
		user-select: none;
	}

	.modern-editor .line-numbers span {
		color: #666;
		font-size: 0.8rem;
		font-family: 'Fira Code', 'Monaco', 'Consolas', monospace;
		text-align: right;
		line-height: 1.6;
	}

	.modern-editor .code-lines {
		flex: 1;
		padding: 1rem;
		font-family: 'Fira Code', 'Monaco', 'Consolas', monospace;
		font-size: 0.85rem;
		line-height: 1.6;
	}

	.modern-editor .code-line {
		margin-bottom: 0.25rem;
		display: flex;
		align-items: center;
	}

	.modern-editor .code-line.indent {
		padding-left: 2rem;
	}

	/* Syntax Highlighting */
	.modern-editor .keyword { color: #569cd6; font-weight: 600; }
	.modern-editor .string { color: #ce9178; }
	.modern-editor .function { color: #dcdcaa; }
	.modern-editor .variable { color: #9cdcfe; }
	.modern-editor .number { color: #b5cea8; }
	.modern-editor .comment { color: #6a9955; }
	.modern-editor .punctuation { color: #d4d4d4; }
	.modern-editor .operator { color: #d4d4d4; }

	/* Status Bar */
	.modern-editor .status-bar {
		background: rgba(0, 0, 0, 0.4);
		padding: 0.75rem 1.5rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-top: 1px solid rgba(139, 92, 246, 0.1);
	}

	.modern-editor .status-left,
	.modern-editor .status-right {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.modern-editor .status-item {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.75rem;
		color: #888;
	}

	.modern-editor .status-icon {
		font-size: 0.8rem;
	}

	.modern-editor .status-icon.typing {
		animation: typingPulse 1.5s ease-in-out infinite;
	}

	.modern-editor .status-icon.auto-save {
		animation: editingPulse 2s ease-in-out infinite;
	}

	.modern-editor .status-icon.online {
		animation: onlinePulse 3s ease-in-out infinite;
	}

	.editor-header {
		background: #2d2d2d;
		padding: 0.75rem 1.5rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-bottom: 1px solid #3a3a3a;
	}

	.editor-tabs {
		display: flex;
		gap: 0.75rem;
	}

	.tab {
		padding: 0.75rem 1.25rem;
		background: #3a3a3a;
		border-radius: 8px 8px 0 0;
		color: #888;
		font-size: 0.9rem;
		cursor: pointer;
		transition: all 0.3s ease;
		position: relative;
		border: 1px solid transparent;
	}

	.tab::before {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		width: 0;
		height: 2px;
		background: #8b5cf6;
		transition: width 0.3s ease;
	}

	.tab:hover::before {
		width: 100%;
	}

	.tab:hover {
		background: #4a4a4a;
		color: #ccc;
		transform: translateY(-2px);
	}

	.tab.active {
		background: #1e1e1e;
		color: white;
		border-color: #8b5cf6;
		box-shadow: 0 0 10px rgba(139, 92, 246, 0.3);
	}

	.tab.active::before {
		width: 100%;
	}

	.tab-ripple {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 0;
		height: 0;
		background: rgba(139, 92, 246, 0.2);
		border-radius: 50%;
		transform: translate(-50%, -50%);
		transition: all 0.3s ease;
		pointer-events: none;
	}

	.tab:active .tab-ripple {
		width: 80px;
		height: 80px;
		opacity: 0;
	}

	.editor-controls {
		display: flex;
		gap: 0.5rem;
		align-items: center;
	}

	.control-dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		cursor: pointer;
		transition: all 0.3s ease;
		border: none;
		position: relative;
		overflow: hidden;
	}

	.control-dot::before {
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		width: 0;
		height: 0;
		background: rgba(255, 255, 255, 0.3);
		border-radius: 50%;
		transform: translate(-50%, -50%);
		transition: all 0.3s ease;
	}

	.control-dot:active::before {
		width: 20px;
		height: 20px;
		opacity: 0;
	}

	.control-dot.red { background: #ff5f56; }
	.control-dot.yellow { background: #ffbd2e; }
	.control-dot.green { background: #27ca3f; }

	.code-content {
		flex: 1;
		padding: 1.5rem;
		font-family: 'Fira Code', monospace;
		font-size: 0.95rem;
		line-height: 1.7;
		overflow-y: auto;
		position: relative;
	}

	.code-content::-webkit-scrollbar {
		width: 8px;
	}

	.code-content::-webkit-scrollbar-track {
		background: #2d2d2d;
	}

	.code-content::-webkit-scrollbar-thumb {
		background: #8b5cf6;
		border-radius: 4px;
	}

	.code-content::-webkit-scrollbar-thumb:hover {
		background: #7c3aed;
	}

	.code-line {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		margin-bottom: 0.5rem;
		padding: 0.25rem 0;
		transition: all 0.3s ease;
		border-radius: 4px;
	}

	.code-line:hover {
		background: rgba(139, 92, 246, 0.1);
		transform: translateX(5px);
	}

	.line-number {
		color: #666;
		width: 40px;
		text-align: right;
		font-size: 0.85rem;
		user-select: none;
		transition: color 0.3s ease;
	}

	.code-line:hover .line-number {
		color: #8b5cf6;
	}

	.code-text {
		color: #d4d4d4;
		flex: 1;
	}

	.keyword { color: #569cd6; }
	.string { color: #ce9178; }
	.function { color: #dcdcaa; }
	.function-name { color: #4ec9b0; }
	.tag { color: #569cd6; }
	.attr { color: #9cdcfe; }

	/* Right Panels */
	.right-panels {
		grid-area: right;
		display: flex;
		flex-direction: column;
		gap: 2px;
		transition: all 0.3s ease;
		position: relative;
	}

	.right-panels.collapsed {
		width: 0;
		opacity: 0;
		overflow: hidden;
	}

	.sidebar-toggle {
		position: absolute;
		top: 50%;
		left: -15px;
		transform: translateY(-50%);
		width: 30px;
		height: 30px;
		background: #8b5cf6;
		border: none;
		border-radius: 50%;
		color: white;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
		box-shadow: 0 2px 10px rgba(139, 92, 246, 0.3);
		z-index: 10;
	}

	.sidebar-toggle:hover {
		background: #7c3aed;
		box-shadow: 0 4px 15px rgba(139, 92, 246, 0.5);
	}

	.sidebar-toggle svg {
		width: 16px;
		height: 16px;
	}

	.debug-panel, .git-panel {
		background: #2d2d2d;
		border: 1px solid #3a3a3a;
		transition: all 0.3s ease;
	}

	.debug-panel:hover, .git-panel:hover {
		border-color: rgba(139, 92, 246, 0.3);
		box-shadow: 0 0 10px rgba(139, 92, 246, 0.1);
	}

	.panel-header {
		background: #3a3a3a;
		padding: 0.75rem 1rem;
		font-size: 0.85rem;
		font-weight: 600;
		color: #ccc;
		border-bottom: 1px solid #4a4a4a;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		transition: all 0.3s ease;
	}

	.panel-header::before {
		content: '';
		width: 8px;
		height: 8px;
		background: #8b5cf6;
		border-radius: 50%;
		animation: pulse 2s infinite;
	}

	.panel-toggle {
		background: none;
		border: none;
		color: #8b5cf6;
		cursor: pointer;
		padding: 0.25rem;
		border-radius: 4px;
		transition: all 0.3s ease;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.panel-toggle:hover {
		background: rgba(139, 92, 246, 0.1);
		color: #7c3aed;
	}

	.panel-toggle svg {
		width: 14px;
		height: 14px;
	}

	.debug-content, .git-content {
		padding: 1rem;
		font-size: 0.85rem;
	}

	.debug-line {
		margin-bottom: 0.5rem;
		padding: 0.25rem 0;
	}

	.debug-line.success { color: #4ade80; }
	.debug-line.info { color: #60a5fa; }
	.debug-line.warning { color: #fbbf24; }

	.git-branch {
		margin-bottom: 0.75rem;
	}

	.branch-name {
		color: #8b5cf6;
		font-weight: 600;
		margin-bottom: 0.25rem;
	}

	.branch-status {
		color: #4ade80;
		font-size: 0.75rem;
	}

	.git-files {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.file-status {
		font-size: 0.75rem;
		padding: 0.25rem 0.5rem;
		border-radius: 4px;
	}

	.file-status.modified {
		background: rgba(251, 191, 36, 0.2);
		color: #fbbf24;
	}

	.file-status.added {
		background: rgba(74, 222, 128, 0.2);
		color: #4ade80;
	}

	/* Bottom Terminal */
	.terminal-panel {
		grid-area: terminal;
		background: #1a1a1a;
		border-top: 1px solid #3a3a3a;
		display: flex;
		flex-direction: column;
		transition: all 0.3s ease;
	}

	.terminal-panel:hover {
		border-top-color: rgba(139, 92, 246, 0.3);
		box-shadow: 0 -5px 15px rgba(139, 92, 246, 0.1);
	}

	.terminal-header {
		background: #2d2d2d;
		padding: 0.75rem 1.5rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-bottom: 1px solid #3a3a3a;
	}

	.terminal-title {
		color: #ccc;
		font-size: 0.9rem;
		font-weight: 600;
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.terminal-title::before {
		content: '▶';
		color: #8b5cf6;
		font-size: 0.8rem;
		animation: pulse 2s infinite;
	}

	.terminal-toggle {
		background: none;
		border: none;
		color: #8b5cf6;
		cursor: pointer;
		padding: 0.25rem;
		border-radius: 4px;
		transition: all 0.3s ease;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-left: 0.5rem;
	}

	.terminal-toggle:hover {
		background: rgba(139, 92, 246, 0.1);
		color: #7c3aed;
	}

	.terminal-toggle svg {
		width: 14px;
		height: 14px;
		transition: transform 0.3s ease;
	}

	.terminal-panel.collapsed .terminal-toggle svg {
		transform: rotate(180deg);
	}

	.terminal-panel.collapsed .terminal-content {
		height: 0;
		overflow: hidden;
		padding: 0;
	}

	.terminal-panel.collapsed {
		grid-row: 2 / 3;
		height: 40px;
	}

	.terminal-content {
		flex: 1;
		padding: 1.5rem;
		font-family: 'Fira Code', monospace;
		font-size: 0.9rem;
		color: #d4d4d4;
		overflow-y: auto;
	}

	.terminal-content::-webkit-scrollbar {
		width: 6px;
	}

	.terminal-content::-webkit-scrollbar-track {
		background: #2d2d2d;
	}

	.terminal-content::-webkit-scrollbar-thumb {
		background: #8b5cf6;
		border-radius: 3px;
	}

	.terminal-line {
		margin-bottom: 0.75rem;
		display: flex;
		align-items: center;
		gap: 0.75rem;
		transition: all 0.3s ease;
		padding: 0.25rem 0;
		border-radius: 4px;
	}

	.terminal-line:hover {
		background: rgba(139, 92, 246, 0.1);
		transform: translateX(5px);
	}

	.prompt {
		color: #8b5cf6;
		font-weight: 600;
	}

	.command {
		color: #60a5fa;
	}

	.output {
		color: #4ade80;
	}

	.cursor {
		animation: blink 1s infinite;
		color: #8b5cf6;
	}

	@keyframes blink {
		0%, 50% { opacity: 1; }
		51%, 100% { opacity: 0; }
	}

	/* Floating Cursors */
	.floating-cursor {
		position: absolute;
		width: 20px;
		height: 20px;
		background: rgba(255, 255, 255, 0.8);
		border-radius: 50%;
		pointer-events: none;
		animation: cursorMove 8s ease-in-out infinite;
		box-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
	}

	.cursor-1 {
		top: 20%;
		left: 30%;
		animation-delay: 0s;
	}

	.cursor-2 {
		top: 60%;
		right: 25%;
		animation-delay: 4s;
	}

	.cursor-3 {
		top: 40%;
		left: 60%;
		animation-delay: 2s;
	}

	@keyframes cursorMove {
		0%, 100% { transform: translate(0, 0) scale(1); }
		25% { transform: translate(50px, -30px) scale(1.2); }
		50% { transform: translate(-20px, 40px) scale(0.8); }
		75% { transform: translate(30px, -20px) scale(1.1); }
	}

	/* Floating Particles */
	.particle {
		position: absolute;
		width: 4px;
		height: 4px;
		background: #8b5cf6;
		border-radius: 50%;
		pointer-events: none;
		animation: particleFloat 6s ease-in-out infinite;
		box-shadow: 0 0 10px rgba(139, 92, 246, 0.8);
	}

	.particle-1 {
		top: 15%;
		left: 20%;
		animation-delay: 0s;
	}

	.particle-2 {
		top: 40%;
		right: 15%;
		animation-delay: 2s;
	}

	.particle-3 {
		bottom: 30%;
		left: 15%;
		animation-delay: 4s;
	}

	.particle-4 {
		bottom: 15%;
		right: 30%;
		animation-delay: 1s;
	}

	.particle-5 {
		top: 30%;
		left: 10%;
		animation-delay: 3s;
	}

	.particle-6 {
		bottom: 40%;
		right: 10%;
		animation-delay: 5s;
	}

	@keyframes particleFloat {
		0%, 100% {
			transform: translateY(0px) scale(1);
			opacity: 0.7;
		}
		50% {
			transform: translateY(-20px) scale(1.2);
			opacity: 1;
		}
	}

	/* Floating Code Snippets */
	.floating-code {
		position: absolute;
		background: rgba(139, 92, 246, 0.1);
		border: 1px solid rgba(139, 92, 246, 0.3);
		border-radius: 6px;
		padding: 0.5rem 0.75rem;
		font-family: 'Fira Code', monospace;
		font-size: 0.8rem;
		color: #8b5cf6;
		pointer-events: none;
		animation: codeFloat 6s ease-in-out infinite;
		backdrop-filter: blur(10px);
	}

	.code-1 {
		top: 15%;
		right: 10%;
		animation-delay: 0s;
	}

	.code-2 {
		top: 70%;
		left: 5%;
		animation-delay: 2s;
	}

	.code-3 {
		top: 50%;
		right: 5%;
		animation-delay: 4s;
	}

	@keyframes codeFloat {
		0%, 100% {
			transform: translateY(0px) rotate(0deg);
			opacity: 0.6;
		}
		50% {
			transform: translateY(-15px) rotate(2deg);
			opacity: 1;
		}
	}

	/* Glow Effects */
	.glow-effect {
		position: absolute;
		width: 100px;
		height: 100px;
		background: radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%);
		border-radius: 50%;
		pointer-events: none;
		animation: glowPulse 4s ease-in-out infinite;
	}

	.glow-1 {
		top: 10%;
		left: 20%;
		animation-delay: 0s;
	}

	.glow-2 {
		bottom: 20%;
		right: 15%;
		animation-delay: 2s;
	}

	@keyframes glowPulse {
		0%, 100% {
			transform: scale(1);
			opacity: 0.3;
		}
		50% {
			transform: scale(1.5);
			opacity: 0.6;
		}
	}

	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(30px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.scroll-indicator {
		position: absolute;
		bottom: 2rem;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		color: #8b5cf6;
		opacity: 0;
		animation: fadeInUp 1s ease-out 5s forwards;
	}

	.scroll-arrow {
		width: 24px;
		height: 24px;
		animation: bounce 2s infinite;
	}

	@keyframes bounce {
		0%, 20%, 50%, 80%, 100% {
			transform: translateY(0);
		}
		40% {
			transform: translateY(-10px);
		}
		60% {
			transform: translateY(-5px);
		}
	}

	.scroll-indicator span {
		font-size: 0.9rem;
		font-weight: 500;
	}

	/* Responsive Design for Name Section */
	@media (max-width: 1024px) {
		.name-content {
			grid-template-columns: 1fr;
			gap: 3rem;
			text-align: center;
		}

		.name-wrapper {
			text-align: center;
		}

		.main-name {
			font-size: 3.5rem;
		}

		.name-visual {
			height: 400px;
		}

		.coding-workspace {
			height: 350px;
			grid-template-columns: 60px 1fr 150px;
			grid-template-rows: 1fr 100px;
		}

		.tool-btn {
			width: 35px;
			height: 35px;
		}

		.tool-btn svg {
			width: 16px;
			height: 16px;
		}

		.file-item {
			font-size: 0.7rem;
			padding: 0.4rem;
		}

		.code-content {
			font-size: 0.8rem;
		}

		.terminal-content {
			font-size: 0.8rem;
		}
	}

	@media (max-width: 768px) {
		.main-name {
			font-size: 2.8rem;
		}

		.typewriter-text {
			font-size: 1.4rem;
		}

		.name-description p {
			font-size: 1rem;
		}

		.name-visual {
			height: 350px;
		}

		.coding-workspace {
			height: 300px;
			grid-template-columns: 50px 1fr 120px;
			grid-template-rows: 1fr 80px;
		}

		.tool-btn {
			width: 30px;
			height: 30px;
		}

		.tool-btn svg {
			width: 14px;
			height: 14px;
		}

		.file-item {
			font-size: 0.6rem;
			padding: 0.3rem;
		}

		.code-content {
			font-size: 0.7rem;
			padding: 0.5rem;
		}

		.terminal-content {
			font-size: 0.7rem;
			padding: 0.5rem;
		}

		.debug-content, .git-content {
			padding: 0.5rem;
			font-size: 0.7rem;
		}
	}

	/* Real-Time Editor Section Styles */
	.about-section {
		padding: 6rem 0;
		background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
		position: relative;
		overflow: hidden;
	}

	.about-section::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
			radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.1) 0%, transparent 50%);
		pointer-events: none;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 2rem;
		position: relative;
		z-index: 1;
	}

	.section-header {
		text-align: center;
		margin-bottom: 4rem;
	}

	.section-title {
		font-size: 3rem;
		font-weight: 800;
		color: #ffffff;
		margin-bottom: 1rem;
		text-shadow: 0 0 30px rgba(139, 92, 246, 0.3);
	}

	.title-accent {
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.section-subtitle {
		font-size: 1.2rem;
		color: #cbd5e1;
		max-width: 600px;
		margin: 0 auto;
		line-height: 1.6;
	}

	.about-content {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3rem;
		align-items: start;
		max-width: 1200px;
		margin: 0 auto;
	}

	/* Profile Card with Advanced Animations */
	.profile-card {
		background: rgba(15, 23, 42, 0.8);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 24px;
		padding: 3rem;
		backdrop-filter: blur(20px);
		box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
		position: relative;
		overflow: hidden;
		max-width: 800px;
		width: 100%;
	}

	.profile-card:hover {
		transform: translateY(-10px) scale(1.02);
		box-shadow: 0 35px 70px rgba(0, 0, 0, 0.4);
		border-color: rgba(139, 92, 246, 0.4);
	}

	.profile-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.1));
		opacity: 0;
		transition: opacity 0.3s ease;
		pointer-events: none;
	}

	.profile-card:hover::before {
		opacity: 1;
	}

	.profile-image {
		text-align: center;
		margin-bottom: 2rem;
		position: relative;
	}

	.image-container {
		position: relative;
		display: inline-block;
	}

	.image-placeholder {
		width: 150px;
		height: 150px;
		border-radius: 50%;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1rem;
		box-shadow: 0 0 40px rgba(139, 92, 246, 0.4);
		position: relative;
		z-index: 2;
		transition: all 0.3s ease;
	}

	.profile-card:hover .image-placeholder {
		transform: scale(1.1);
		box-shadow: 0 0 60px rgba(139, 92, 246, 0.6);
	}

	.avatar-icon {
		width: 80px;
		height: 80px;
		color: white;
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
		box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
	}

	.floating-icon:nth-child(1) { top: 10%; right: 10%; }
	.floating-icon:nth-child(2) { top: 20%; left: 5%; }
	.floating-icon:nth-child(3) { bottom: 20%; right: 5%; }
	.floating-icon:nth-child(4) { bottom: 10%; left: 10%; }

	.profile-info {
		text-align: center;
		position: relative;
		z-index: 2;
	}

	.profile-name {
		font-size: 2.5rem;
		font-weight: 700;
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		margin-bottom: 0.5rem;
	}

	.profile-title {
		font-size: 1.2rem;
		color: #8b5cf6;
		font-weight: 600;
		margin-bottom: 1.5rem;
	}

	.profile-description {
		font-size: 1.1rem;
		color: #94a3b8;
		line-height: 1.6;
		margin-bottom: 2rem;
		max-width: 600px;
		margin-left: auto;
		margin-right: auto;
	}

	.profile-stats {
		display: flex;
		justify-content: center;
		gap: 3rem;
		margin-top: 2rem;
	}

	.stat {
		text-align: center;
		position: relative;
	}

	.stat-number {
		display: block;
		font-size: 2.5rem;
		font-weight: 700;
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		margin-bottom: 0.5rem;
	}

	.stat-label {
		font-size: 0.9rem;
		color: #64748b;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		font-weight: 500;
	}

	/* Skills & Expertise Section */
	.skills-expertise {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.skills-section {
		width: 100%;
	}

	.expertise-section {
		width: 100%;
	}

	.expertise-title {
		font-size: 1.5rem;
		font-weight: 700;
		text-align: center;
		margin-bottom: 1.5rem;
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.tech-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1rem;
	}

	.tech-category {
		background: rgba(15, 23, 42, 0.6);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 12px;
		padding: 1rem;
		backdrop-filter: blur(10px);
		transition: all 0.3s ease;
	}

	.tech-category:hover {
		transform: translateY(-3px);
		border-color: rgba(139, 92, 246, 0.4);
		box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
	}

	.tech-category h4 {
		font-size: 1rem;
		font-weight: 600;
		color: #8b5cf6;
		margin-bottom: 0.8rem;
		text-align: center;
	}

	.tech-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		justify-content: center;
	}

	.skills-title {
		font-size: 2rem;
		font-weight: 700;
		text-align: center;
		margin-bottom: 2rem;
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.skills-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 2rem;
	}

	.skill-item {
		background: rgba(15, 23, 42, 0.6);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 16px;
		padding: 1.5rem;
		backdrop-filter: blur(10px);
		transition: all 0.3s ease;
	}

	.skill-item:hover {
		transform: translateY(-5px);
		border-color: rgba(139, 92, 246, 0.4);
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
	}

	.skill-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1rem;
	}

	.skill-name {
		font-weight: 600;
		color: #e0e0e0;
		font-size: 1.1rem;
	}

	.skill-percentage {
		color: #8b5cf6;
		font-weight: 600;
		font-size: 1.1rem;
	}

	.skill-bar {
		height: 8px;
		background: #334155;
		border-radius: 4px;
		overflow: hidden;
		position: relative;
	}

	.skill-progress {
		height: 100%;
		border-radius: 4px;
		transition: width 2s ease;
		position: relative;
		width: 0;
	}

	.skill-progress::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
		animation: shimmer 2s infinite;
	}

	/* Expertise Cards */
	.about-details {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 2rem;
		width: 100%;
		max-width: 1200px;
	}

	.detail-card {
		background: rgba(15, 23, 42, 0.6);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 20px;
		padding: 2rem;
		backdrop-filter: blur(15px);
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
		position: relative;
		overflow: hidden;
	}

	.detail-card:hover {
		transform: translateY(-10px) rotateX(5deg);
		border-color: rgba(139, 92, 246, 0.4);
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
	}

	.detail-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(6, 182, 212, 0.1));
		opacity: 0;
		transition: opacity 0.3s ease;
		pointer-events: none;
	}

	.detail-card:hover::before {
		opacity: 1;
	}

	.card-icon {
		width: 60px;
		height: 60px;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border-radius: 16px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 1.5rem;
		position: relative;
		z-index: 2;
		transition: all 0.3s ease;
	}

	.detail-card:hover .card-icon {
		transform: scale(1.1) rotate(5deg);
	}

	.card-icon svg {
		width: 30px;
		height: 30px;
		color: white;
	}

	.detail-card h4 {
		font-size: 1.3rem;
		font-weight: 600;
		color: #e0e0e0;
		margin-bottom: 1rem;
		position: relative;
		z-index: 2;
	}

	.detail-card p {
		color: #94a3b8;
		line-height: 1.6;
		margin-bottom: 1.5rem;
		position: relative;
		z-index: 2;
	}

	.card-tech {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		position: relative;
		z-index: 2;
	}

	.tech-tag {
		background: rgba(139, 92, 246, 0.2);
		color: #8b5cf6;
		padding: 0.4rem 0.8rem;
		border-radius: 20px;
		font-size: 0.8rem;
		font-weight: 500;
		border: 1px solid rgba(139, 92, 246, 0.3);
		transition: all 0.2s ease;
	}

	.tech-tag:hover {
		background: rgba(139, 92, 246, 0.3);
		transform: scale(1.05);
	}

	/* Timeline Section */
	.timeline-section {
		width: 100%;
		max-width: 800px;
	}

	.timeline-title {
		font-size: 2rem;
		font-weight: 700;
		text-align: center;
		margin-bottom: 3rem;
		background: linear-gradient(135deg, #8b5cf6, #06b6d4);
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.timeline {
		position: relative;
		padding-left: 2rem;
	}

	.timeline::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 2px;
		background: linear-gradient(to bottom, #8b5cf6, #06b6d4);
	}

	.timeline-item {
		position: relative;
		margin-bottom: 3rem;
		padding-left: 2rem;
	}

	.timeline-marker {
		position: absolute;
		left: -1.5rem;
		top: 0.5rem;
		width: 12px;
		height: 12px;
		background: #8b5cf6;
		border: 3px solid #1e293b;
		border-radius: 50%;
		box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
	}

	.timeline-content {
		background: rgba(15, 23, 42, 0.6);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 16px;
		padding: 1.5rem;
		backdrop-filter: blur(10px);
		transition: all 0.3s ease;
	}

	.timeline-content:hover {
		transform: translateX(10px);
		border-color: rgba(139, 92, 246, 0.4);
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
	}

	.timeline-year {
		color: #8b5cf6;
		font-weight: 600;
		font-size: 0.9rem;
		margin-bottom: 0.5rem;
	}

	.timeline-content h4 {
		color: #e0e0e0;
		font-size: 1.2rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
	}

	.timeline-content p {
		color: #94a3b8;
		line-height: 1.6;
		margin: 0;
	}

	/* Animations */
	@keyframes float {
		0%, 100% { transform: translateY(0px) rotate(0deg); }
		50% { transform: translateY(-20px) rotate(5deg); }
	}

	@keyframes shimmer {
		0% { transform: translateX(-100%); }
		100% { transform: translateX(100%); }
	}

	.profile-card {
		background: rgba(15, 23, 42, 0.8);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 20px;
		padding: 2rem;
		backdrop-filter: blur(20px);
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
		transition: all 0.3s ease;
	}

	.profile-card:hover {
		transform: translateY(-5px);
		box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
		border-color: rgba(139, 92, 246, 0.4);
	}

	.profile-image {
		text-align: center;
		margin-bottom: 2rem;
	}

	.image-placeholder {
		width: 120px;
		height: 120px;
		border-radius: 50%;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1rem;
		box-shadow: 0 0 30px rgba(139, 92, 246, 0.4);
	}

	.avatar-icon {
		width: 60px;
		height: 60px;
		color: #ffffff;
	}


	.status-dot {
		width: 8px;
		height: 8px;
		background: #10b981;
		border-radius: 50%;
		animation: pulse 2s infinite;
	}

	@keyframes pulse {
		0%, 100% { opacity: 1; }
		50% { opacity: 0.5; }
	}

	.profile-info h3 {
		font-size: 1.5rem;
		font-weight: 700;
		color: #ffffff;
		margin-bottom: 0.5rem;
		text-align: center;
	}

	.profile-info p {
		color: #cbd5e1;
		text-align: center;
		margin-bottom: 2rem;
		line-height: 1.6;
	}

	.profile-stats {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1rem;
	}

	.stat {
		text-align: center;
		padding: 1rem;
		background: rgba(139, 92, 246, 0.1);
		border-radius: 12px;
		border: 1px solid rgba(139, 92, 246, 0.2);
	}

	.stat-number {
		display: block;
		font-size: 1.5rem;
		font-weight: 800;
		color: #8b5cf6;
		margin-bottom: 0.25rem;
	}

	.stat-label {
		font-size: 0.8rem;
		color: #cbd5e1;
		font-weight: 500;
	}

	.skills-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2rem;
		margin-bottom: 2rem;
	}

	.skill-category {
		background: rgba(15, 23, 42, 0.6);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 16px;
		padding: 1.5rem;
		backdrop-filter: blur(10px);
	}


	.skill-item {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.skill-name {
		font-size: 0.9rem;
		font-weight: 600;
		color: #e2e8f0;
	}

	.skill-bar {
		height: 6px;
		background: rgba(139, 92, 246, 0.2);
		border-radius: 3px;
		overflow: hidden;
	}

	.skill-progress {
		height: 100%;
		background: linear-gradient(90deg, #8b5cf6, #6366f1);
		border-radius: 3px;
		transition: width 1s ease;
		box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
	}


	/* Responsive Design */
	@media (max-width: 1024px) {
		.about-content {
			grid-template-columns: 1fr;
			gap: 3rem;
		}

		.skills-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 768px) {
		.about-section {
			padding: 4rem 0;
		}

		.section-title {
			font-size: 2.5rem;
		}

		.container {
			padding: 0 1rem;
		}

		.profile-card {
			padding: 2rem;
			margin: 0 1rem;
		}

		.profile-name {
			font-size: 2rem;
		}

		.profile-stats {
			gap: 2rem;
		}

		.stat-number {
			font-size: 2rem;
		}

		.skills-grid {
			grid-template-columns: 1fr;
		}

		.about-content {
			grid-template-columns: 1fr;
			gap: 2rem;
		}

		.tech-grid {
			grid-template-columns: 1fr;
		}

		.skills-grid {
			grid-template-columns: 1fr;
		}
	}

	/* Projects Section Styles */
	.projects-section {
		padding: 6rem 0;
		background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
		position: relative;
		overflow: hidden;
	}

	.projects-section::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			radial-gradient(circle at 25% 25%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
			radial-gradient(circle at 75% 75%, rgba(99, 102, 241, 0.1) 0%, transparent 50%);
		pointer-events: none;
	}

	/* Project Filters */
	.project-filters {
		display: flex;
		justify-content: center;
		gap: 1rem;
		margin-bottom: 3rem;
		flex-wrap: wrap;
	}

	.filter-btn {
		padding: 0.75rem 1.5rem;
		background: rgba(15, 23, 42, 0.8);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 25px;
		color: #cbd5e1;
		font-size: 0.9rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.3s ease;
		position: relative;
		overflow: hidden;
	}

	.filter-btn::before {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.2), transparent);
		transition: left 0.5s ease;
	}

	.filter-btn:hover::before {
		left: 100%;
	}

	.filter-btn:hover {
		background: rgba(139, 92, 246, 0.1);
		border-color: rgba(139, 92, 246, 0.4);
		color: #8b5cf6;
		transform: translateY(-2px);
		box-shadow: 0 5px 15px rgba(139, 92, 246, 0.2);
	}

	.filter-btn.active {
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border-color: #8b5cf6;
		color: white;
		box-shadow: 0 5px 20px rgba(139, 92, 246, 0.4);
	}

	/* Projects Grid */
	.projects-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
		gap: 2rem;
		margin-bottom: 3rem;
	}

	.project-card {
		background: rgba(15, 23, 42, 0.8);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 20px;
		overflow: hidden;
		transition: all 0.3s ease;
		position: relative;
		backdrop-filter: blur(20px);
	}

	.project-card:hover {
		transform: translateY(-10px);
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
		border-color: rgba(139, 92, 246, 0.4);
	}

	.project-image {
		position: relative;
		height: 200px;
		background: linear-gradient(135deg, #1e293b, #334155);
		overflow: hidden;
	}

	.project-overlay {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.8);
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 0;
		transition: all 0.3s ease;
		backdrop-filter: blur(10px);
	}

	.project-card:hover .project-overlay {
		opacity: 1;
	}

	.project-links {
		display: flex;
		gap: 1rem;
	}

	.project-link-btn {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.75rem 1.5rem;
		background: rgba(139, 92, 246, 0.9);
		border: none;
		border-radius: 25px;
		color: white;
		font-size: 0.9rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.3s ease;
		backdrop-filter: blur(10px);
	}

	.project-link-btn:hover {
		background: rgba(139, 92, 246, 1);
		transform: scale(1.05);
		box-shadow: 0 5px 15px rgba(139, 92, 246, 0.4);
	}

	.project-link-btn svg {
		width: 16px;
		height: 16px;
	}

	.project-placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
	}

	.project-icon {
		width: 80px;
		height: 80px;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border-radius: 20px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);
	}

	.project-icon svg {
		width: 40px;
		height: 40px;
	}

	.project-content {
		padding: 2rem;
	}

	.project-category {
		color: #8b5cf6;
		font-size: 0.85rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		margin-bottom: 0.5rem;
	}

	.project-title {
		font-size: 1.5rem;
		font-weight: 700;
		color: #ffffff;
		margin-bottom: 1rem;
		line-height: 1.3;
	}

	.project-description {
		color: #cbd5e1;
		line-height: 1.6;
		margin-bottom: 1.5rem;
		font-size: 0.95rem;
	}

	.project-tech {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tech-tag {
		padding: 0.4rem 0.8rem;
		background: rgba(139, 92, 246, 0.1);
		border: 1px solid rgba(139, 92, 246, 0.3);
		border-radius: 15px;
		color: #8b5cf6;
		font-size: 0.8rem;
		font-weight: 500;
		transition: all 0.3s ease;
	}

	.tech-tag:hover {
		background: rgba(139, 92, 246, 0.2);
		border-color: rgba(139, 92, 246, 0.5);
		transform: translateY(-2px);
	}

	/* Projects Footer */
	.projects-footer {
		text-align: center;
	}

	.view-more-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1rem 2rem;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border: none;
		border-radius: 50px;
		color: white;
		font-size: 1rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.3s ease;
		position: relative;
		overflow: hidden;
	}

	.view-more-btn::before {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
		transition: left 0.5s ease;
	}

	.view-more-btn:hover::before {
		left: 100%;
	}

	.view-more-btn:hover {
		transform: translateY(-3px);
		box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
	}

	.view-more-btn svg {
		width: 20px;
		height: 20px;
		transition: transform 0.3s ease;
	}

	.view-more-btn:hover svg {
		transform: translateX(5px);
	}

	/* Responsive Design */
	@media (max-width: 1024px) {
		.projects-grid {
			grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
			gap: 1.5rem;
		}
	}

	@media (max-width: 768px) {
		.projects-section {
			padding: 4rem 0;
		}

		.projects-grid {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}

		.project-filters {
			gap: 0.5rem;
		}

		.filter-btn {
			padding: 0.6rem 1.2rem;
			font-size: 0.85rem;
		}

		.project-content {
			padding: 1.5rem;
		}

		.project-title {
			font-size: 1.3rem;
		}
	}

	/* Skills Section Styles */
	.skills-section {
		padding: 6rem 0;
		background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
		position: relative;
		overflow: hidden;
	}

	.skills-section::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
			radial-gradient(circle at 80% 80%, rgba(99, 102, 241, 0.1) 0%, transparent 50%);
		pointer-events: none;
	}

	/* Skills Grid */
	.skills-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 2rem;
		margin-bottom: 4rem;
	}

	.skill-category {
		background: rgba(15, 23, 42, 0.8);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 20px;
		padding: 2rem;
		transition: all 0.3s ease;
		backdrop-filter: blur(20px);
		position: relative;
		overflow: hidden;
	}

	.skill-category::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 3px;
		background: linear-gradient(90deg, #8b5cf6, #6366f1, #8b5cf6);
		background-size: 200% 100%;
		animation: shimmer 3s ease-in-out infinite;
	}

	.skill-category:hover {
		transform: translateY(-5px);
		box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
		border-color: rgba(139, 92, 246, 0.4);
	}

	.category-header {
		text-align: center;
		margin-bottom: 2rem;
	}

	.category-icon {
		width: 60px;
		height: 60px;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border-radius: 15px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1rem;
		color: white;
		box-shadow: 0 10px 25px rgba(139, 92, 246, 0.3);
	}

	.category-icon svg {
		width: 30px;
		height: 30px;
	}

	.category-title {
		font-size: 1.4rem;
		font-weight: 700;
		color: #ffffff;
		margin-bottom: 0.5rem;
	}

	.category-description {
		color: #cbd5e1;
		font-size: 0.9rem;
		line-height: 1.5;
	}

	.skills-list {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.skill-item {
		transition: all 0.3s ease;
	}

	.skill-item:hover {
		transform: translateX(5px);
	}

	.skill-info {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.5rem;
	}

	.skill-name {
		color: #ffffff;
		font-weight: 600;
		font-size: 0.95rem;
	}

	.skill-percentage {
		color: #8b5cf6;
		font-weight: 700;
		font-size: 0.9rem;
	}

	.skill-bar {
		height: 8px;
		background: rgba(139, 92, 246, 0.1);
		border-radius: 10px;
		overflow: hidden;
		position: relative;
	}

	.skill-progress {
		height: 100%;
		background: linear-gradient(90deg, #8b5cf6, #6366f1);
		border-radius: 10px;
		width: 0;
		transition: width 1.5s ease-in-out;
		position: relative;
		overflow: hidden;
	}

	.skill-progress::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
		animation: progressShimmer 2s ease-in-out infinite;
	}

	/* Skills Summary */
	.skills-summary {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 2rem;
	}

	.summary-card {
		background: rgba(15, 23, 42, 0.6);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 15px;
		padding: 2rem;
		text-align: center;
		transition: all 0.3s ease;
		backdrop-filter: blur(15px);
	}

	.summary-card:hover {
		transform: translateY(-5px);
		box-shadow: 0 10px 25px rgba(139, 92, 246, 0.2);
		border-color: rgba(139, 92, 246, 0.4);
	}

	.summary-icon {
		width: 50px;
		height: 50px;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1rem;
		color: white;
		box-shadow: 0 5px 15px rgba(139, 92, 246, 0.3);
	}

	.summary-icon svg {
		width: 25px;
		height: 25px;
	}

	.summary-content h3 {
		font-size: 1.2rem;
		font-weight: 700;
		color: #ffffff;
		margin-bottom: 0.5rem;
	}

	.summary-content p {
		color: #cbd5e1;
		font-size: 0.9rem;
		line-height: 1.5;
	}

	/* Animations */
	@keyframes shimmer {
		0% { background-position: -200% 0; }
		100% { background-position: 200% 0; }
	}

	@keyframes progressShimmer {
		0% { transform: translateX(-100%); }
		100% { transform: translateX(100%); }
	}


	/* Responsive Design */
	@media (max-width: 1024px) {
		.skills-grid {
			grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
			gap: 1.5rem;
		}
	}

	@media (max-width: 768px) {
		.skills-section {
			padding: 4rem 0;
		}

		.skills-grid {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}

		.skill-category {
			padding: 1.5rem;
		}

		.skills-summary {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}

		.summary-card {
			padding: 1.5rem;
		}
	}

	/* Contact Section Styles */
	.contact-section {
		padding: 6rem 0;
		background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
		position: relative;
		overflow: hidden;
	}

	.contact-section::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			radial-gradient(circle at 30% 30%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
			radial-gradient(circle at 70% 70%, rgba(99, 102, 241, 0.1) 0%, transparent 50%);
		pointer-events: none;
	}

	/* Contact Content */
	.contact-content {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 4rem;
		margin-bottom: 4rem;
	}

	/* Contact Form */
	.contact-form-container {
		background: rgba(15, 23, 42, 0.8);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 20px;
		padding: 2.5rem;
		backdrop-filter: blur(20px);
		position: relative;
		overflow: hidden;
	}

	.contact-form-container::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 3px;
		background: linear-gradient(90deg, #8b5cf6, #6366f1, #8b5cf6);
		background-size: 200% 100%;
		animation: shimmer 3s ease-in-out infinite;
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.form-group {
		position: relative;
	}

	.form-label {
		display: block;
		color: #ffffff;
		font-weight: 600;
		font-size: 0.9rem;
		margin-bottom: 0.5rem;
	}

	.form-input, .form-textarea {
		width: 100%;
		padding: 1rem 1.5rem;
		background: rgba(15, 23, 42, 0.6);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 12px;
		color: #ffffff;
		font-size: 1rem;
		transition: all 0.3s ease;
		position: relative;
	}

	.form-input:focus, .form-textarea:focus {
		outline: none;
		border-color: #8b5cf6;
		box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
		background: rgba(15, 23, 42, 0.8);
	}

	.form-input::placeholder, .form-textarea::placeholder {
		color: #64748b;
	}

	.form-textarea {
		resize: vertical;
		min-height: 120px;
		font-family: inherit;
	}

	.input-ripple {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(139, 92, 246, 0.1);
		border-radius: 12px;
		opacity: 0;
		transition: opacity 0.3s ease;
		pointer-events: none;
	}

	.form-input:focus + .input-ripple,
	.form-textarea:focus + .input-ripple {
		opacity: 1;
	}

	.submit-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		padding: 1rem 2rem;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border: none;
		border-radius: 12px;
		color: white;
		font-size: 1rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.3s ease;
		position: relative;
		overflow: hidden;
		margin-top: 1rem;
	}

	.submit-btn::before {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
		transition: left 0.5s ease;
	}

	.submit-btn:hover::before {
		left: 100%;
	}

	.submit-btn:hover:not(:disabled) {
		transform: translateY(-2px);
		box-shadow: 0 10px 25px rgba(139, 92, 246, 0.4);
	}

	.submit-btn:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.submit-btn svg {
		width: 20px;
		height: 20px;
		transition: transform 0.3s ease;
	}

	.submit-btn:hover:not(:disabled) svg {
		transform: translateX(3px);
	}

	.loading-spinner {
		width: 20px;
		height: 20px;
		border: 2px solid rgba(255, 255, 255, 0.3);
		border-top: 2px solid white;
		border-radius: 50%;
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}

	/* Contact Information */
	.contact-info {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.contact-card {
		background: rgba(15, 23, 42, 0.6);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 15px;
		padding: 1.5rem;
		display: flex;
		align-items: center;
		gap: 1rem;
		transition: all 0.3s ease;
		backdrop-filter: blur(15px);
	}

	.contact-card:hover {
		transform: translateX(5px);
		box-shadow: 0 10px 25px rgba(139, 92, 246, 0.2);
		border-color: rgba(139, 92, 246, 0.4);
	}

	.contact-icon {
		width: 50px;
		height: 50px;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		box-shadow: 0 5px 15px rgba(139, 92, 246, 0.3);
		flex-shrink: 0;
	}

	.contact-icon svg {
		width: 24px;
		height: 24px;
	}

	.contact-details h3 {
		font-size: 1.1rem;
		font-weight: 700;
		color: #ffffff;
		margin-bottom: 0.25rem;
	}

	.contact-details p {
		color: #cbd5e1;
		font-size: 0.9rem;
		margin-bottom: 0.5rem;
	}

	.contact-link {
		color: #8b5cf6;
		text-decoration: none;
		font-size: 0.85rem;
		font-weight: 600;
		transition: all 0.3s ease;
	}

	.contact-link:hover {
		color: #7c3aed;
		text-decoration: underline;
	}

	/* Social Links */
	.social-links {
		display: flex;
		justify-content: center;
		gap: 2rem;
		flex-wrap: wrap;
	}

	.social-link {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1rem 1.5rem;
		background: rgba(15, 23, 42, 0.8);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 50px;
		color: #cbd5e1;
		text-decoration: none;
		font-weight: 600;
		transition: all 0.3s ease;
		backdrop-filter: blur(20px);
	}

	.social-link:hover {
		background: rgba(139, 92, 246, 0.1);
		border-color: rgba(139, 92, 246, 0.4);
		color: #8b5cf6;
		transform: translateY(-3px);
		box-shadow: 0 10px 25px rgba(139, 92, 246, 0.2);
	}

	.social-link svg {
		width: 20px;
		height: 20px;
		transition: transform 0.3s ease;
	}

	.social-link:hover svg {
		transform: scale(1.1);
	}

	/* Responsive Design */
	@media (max-width: 1024px) {
		.contact-content {
			grid-template-columns: 1fr;
			gap: 3rem;
		}
	}

	@media (max-width: 768px) {
		.contact-section {
			padding: 4rem 0;
		}

		.contact-form-container {
			padding: 2rem;
		}

		.contact-content {
			gap: 2rem;
		}

		.social-links {
			gap: 1rem;
		}

		.social-link {
			padding: 0.75rem 1.25rem;
			font-size: 0.9rem;
		}
	}

	/* Footer Section Styles */
	.footer-section {
		background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
		border-top: 1px solid rgba(139, 92, 246, 0.2);
		position: relative;
		overflow: hidden;
	}

	.footer-section::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			radial-gradient(circle at 25% 25%, rgba(139, 92, 246, 0.05) 0%, transparent 50%),
			radial-gradient(circle at 75% 75%, rgba(99, 102, 241, 0.05) 0%, transparent 50%);
		pointer-events: none;
	}

	.footer-content {
		display: grid;
		grid-template-columns: 1fr 2fr;
		gap: 4rem;
		padding: 4rem 0 2rem;
		position: relative;
		z-index: 1;
	}

	/* Footer Brand */
	.footer-brand {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.footer-logo {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.logo-icon {
		width: 50px;
		height: 50px;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		box-shadow: 0 5px 15px rgba(139, 92, 246, 0.3);
	}

	.logo-icon svg {
		width: 28px;
		height: 28px;
	}

	.logo-text h3 {
		font-size: 1.5rem;
		font-weight: 700;
		color: #ffffff;
		margin-bottom: 0.25rem;
	}

	.logo-text p {
		color: #8b5cf6;
		font-size: 0.9rem;
		font-weight: 500;
	}

	.footer-description {
		color: #cbd5e1;
		line-height: 1.6;
		font-size: 0.95rem;
	}

	.footer-social {
		display: flex;
		gap: 1rem;
	}

	.social-icon {
		width: 45px;
		height: 45px;
		background: rgba(15, 23, 42, 0.8);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: #cbd5e1;
		text-decoration: none;
		transition: all 0.3s ease;
		backdrop-filter: blur(20px);
	}

	.social-icon:hover {
		background: rgba(139, 92, 246, 0.1);
		border-color: rgba(139, 92, 246, 0.4);
		color: #8b5cf6;
		transform: translateY(-3px);
		box-shadow: 0 10px 25px rgba(139, 92, 246, 0.2);
	}

	.social-icon svg {
		width: 20px;
		height: 20px;
		transition: transform 0.3s ease;
	}

	.social-icon:hover svg {
		transform: scale(1.1);
	}

	/* Footer Links */
	.footer-links {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}

	.link-group h4 {
		font-size: 1.1rem;
		font-weight: 700;
		color: #ffffff;
		margin-bottom: 1rem;
	}

	.link-group ul {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.footer-link {
		color: #cbd5e1;
		text-decoration: none;
		font-size: 0.9rem;
		transition: all 0.3s ease;
		position: relative;
	}

	.footer-link::before {
		content: '';
		position: absolute;
		left: -10px;
		top: 50%;
		transform: translateY(-50%);
		width: 0;
		height: 2px;
		background: linear-gradient(90deg, #8b5cf6, #6366f1);
		transition: width 0.3s ease;
	}

	.footer-link:hover {
		color: #8b5cf6;
		transform: translateX(5px);
	}

	.footer-link:hover::before {
		width: 6px;
	}

	/* Footer Bottom */
	.footer-bottom {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 2rem 0;
		border-top: 1px solid rgba(139, 92, 246, 0.1);
		position: relative;
		z-index: 1;
	}

	.footer-copyright p {
		color: #64748b;
		font-size: 0.85rem;
		margin: 0.25rem 0;
	}

	.footer-tech {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.footer-tech span {
		color: #64748b;
		font-size: 0.85rem;
	}

	.tech-badges {
		display: flex;
		gap: 0.5rem;
	}

	.tech-badge {
		padding: 0.25rem 0.75rem;
		background: rgba(139, 92, 246, 0.1);
		border: 1px solid rgba(139, 92, 246, 0.2);
		border-radius: 15px;
		color: #8b5cf6;
		font-size: 0.75rem;
		font-weight: 500;
		transition: all 0.3s ease;
	}

	.tech-badge:hover {
		background: rgba(139, 92, 246, 0.2);
		border-color: rgba(139, 92, 246, 0.4);
		transform: translateY(-2px);
	}

	/* Back to Top Button */
	.back-to-top {
		position: fixed;
		bottom: 2rem;
		right: 2rem;
		width: 50px;
		height: 50px;
		background: linear-gradient(135deg, #8b5cf6, #6366f1);
		border: none;
		border-radius: 50%;
		color: white;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
		box-shadow: 0 5px 15px rgba(139, 92, 246, 0.3);
		z-index: 1000;
		opacity: 0;
		visibility: hidden;
		transform: translateY(20px);
	}


	.back-to-top:hover {
		transform: translateY(-3px);
		box-shadow: 0 10px 25px rgba(139, 92, 246, 0.4);
	}

	.back-to-top svg {
		width: 24px;
		height: 24px;
		transition: transform 0.3s ease;
	}

	.back-to-top:hover svg {
		transform: translateY(-2px);
	}

	/* Responsive Design */
	@media (max-width: 1024px) {
		.footer-content {
			grid-template-columns: 1fr;
			gap: 3rem;
		}

		.footer-links {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 768px) {
		.footer-content {
			padding: 3rem 0 1.5rem;
			gap: 2rem;
		}

		.footer-links {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}

		.footer-bottom {
			flex-direction: column;
			gap: 1rem;
			text-align: center;
		}

		.footer-social {
			justify-content: center;
		}

		.back-to-top {
			bottom: 1rem;
			right: 1rem;
			width: 45px;
			height: 45px;
		}

		.back-to-top svg {
			width: 20px;
			height: 20px;
		}
	}
</style>

