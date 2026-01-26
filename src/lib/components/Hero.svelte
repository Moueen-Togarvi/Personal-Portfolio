<script lang="ts">
    import { onMount } from "svelte";
    import * as THREE from "three";
    import { ArrowRight, Code, Server, Database } from "lucide-svelte";

    let canvas: HTMLCanvasElement;
    let container: HTMLElement;

    onMount(() => {
        if (!canvas || !container) return;

        // Scene Setup
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x050505, 0.05);

        // Camera
        const camera = new THREE.PerspectiveCamera(
            75,
            container.clientWidth / container.clientHeight,
            0.1,
            1000,
        );
        camera.position.z = 5;

        // Renderer
        const renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
        });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Geometry (Icosahedron for that "Apollo" abstract look)
        const geometry = new THREE.IcosahedronGeometry(1.8, 1);

        // Material
        const material = new THREE.MeshBasicMaterial({
            color: 0x10b981,
            wireframe: true,
            transparent: true,
            opacity: 0.3,
        });

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        // Inner glowing core
        const coreGeo = new THREE.IcosahedronGeometry(1.0, 0);
        const coreMat = new THREE.MeshBasicMaterial({
            color: 0x064e3b,
            wireframe: true,
            transparent: true,
            opacity: 0.8,
        });
        const core = new THREE.Mesh(coreGeo, coreMat);
        scene.add(core);

        // Animation Loop
        const animate = () => {
            requestAnimationFrame(animate);

            mesh.rotation.x += 0.002;
            mesh.rotation.y += 0.003;

            core.rotation.x -= 0.005;
            core.rotation.y -= 0.005;

            // Mouse effect interaction could go here

            renderer.render(scene, camera);
        };

        animate();

        // Resize Handler
        const handleResize = () => {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            renderer.dispose();
            // clean up other resources
        };
    });
</script>

<section
    class="relative min-h-screen flex flex-col items-center justify-center pt-24 overflow-hidden"
>
    <!-- 3D Canvas Background/Center -->
    <div
        bind:this={container}
        class="absolute inset-0 z-0 pointer-events-none opacity-60"
    >
        <canvas bind:this={canvas} class="w-full h-full"></canvas>
    </div>

    <!-- Content -->
    <div class="z-10 text-center px-4 max-w-4xl mx-auto space-y-8 mt-[-50px]">
        <!-- Abstract "Avatar" placeholder wrapper if needed, or just let 3D be the center -->
        <!-- Tech Stack Row floating above text -->
        <div
            class="flex items-center justify-center gap-6 mb-6 animate-fade-in-up md:gap-8"
        >
            <div
                class="p-3 rounded-2xl bg-white/5 border border-white/10 shadow-lg shadow-brand-accent/20 backdrop-blur-sm hover:scale-110 transition-transform"
            >
                <Code size={24} class="text-brand-accent" />
            </div>
            <div
                class="p-3 rounded-2xl bg-white/5 border border-white/10 shadow-lg shadow-purple-500/20 backdrop-blur-sm hover:scale-110 transition-transform"
            >
                <Server size={24} class="text-purple-400" />
            </div>
            <div
                class="p-3 rounded-2xl bg-white/5 border border-white/10 shadow-lg shadow-emerald-500/20 backdrop-blur-sm hover:scale-110 transition-transform"
            >
                <Database size={24} class="text-emerald-400" />
            </div>
        </div>

        <h1
            class="text-5xl md:text-7xl font-bold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 pb-2"
        >
            Hi, I'm Moueen. <br />
            I develop
            <span class="italic font-serif text-brand-accent brightness-110"
                >Web Experiences</span
            >.
        </h1>

        <p
            class="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
            Full Stack Developer specializing in SvelteKit, Django, and
            interactive 3D web design. Building the bridge between robust
            engineering and premium aesthetics.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <a
                href="#work"
                class="group px-8 py-3.5 bg-brand-accent text-white rounded-full font-medium transition-all hover:bg-brand-accent/90 hover:shadow-lg hover:shadow-brand-accent/25 flex items-center gap-2"
            >
                View Projects
                <ArrowRight
                    size={18}
                    class="group-hover:translate-x-1 transition-transform"
                />
            </a>
            <a
                href="#contact"
                class="px-8 py-3.5 bg-white/5 text-white border border-white/10 rounded-full font-medium hover:bg-white/10 transition-all backdrop-blur-sm"
            >
                Contact Me
            </a>
        </div>
    </div>
</section>

<style>
    /* Slight fade-in animation for initial load */
    .animate-fade-in-up {
        animation: fadeInUp 1s ease-out forwards;
        opacity: 0;
        transform: translateY(20px);
    }

    @keyframes fadeInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
</style>
