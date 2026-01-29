<script lang="ts">
    import { onMount, tick } from "svelte";
    import * as THREE from "three";
    import { fade } from "svelte/transition";
    import { Zap, Scan, Sparkles, RefreshCcw, Info } from "lucide-svelte";

    // Common state
    let activeExperiment = $state(0);
    const experiments = [
        { id: 0, name: "Quantum Assembly", icon: Zap },
        { id: 1, name: "Holographic Scan", icon: Scan },
        { id: 2, name: "Neural Decoder", icon: Sparkles },
    ];

    let container: HTMLElement;
    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let frameId: number;

    // Experiment state
    let isHovered = $state(false);

    // --- SHARED THREE.JS SETUP ---
    function initThree() {
        if (!container) return;

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(
            75,
            container.clientWidth / container.clientHeight,
            0.1,
            1000,
        );
        camera.position.z = 250;

        renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
        });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        animate();
    }

    function animate() {
        frameId = requestAnimationFrame(animate);

        // Per-experiment animation logic
        if (activeExperiment === 0 && particles) {
            updateQuantumAssembly();
        } else if (activeExperiment === 1 && holographicMesh) {
            updateHolographicScan();
        }

        renderer.render(scene, camera);
    }

    // --- EXPERIMENT 0: QUANTUM ASSEMBLY ---
    let particles: THREE.Points;
    let particlePositions: Float32Array;
    let targetPositions: Float32Array;
    let originalColors: Float32Array;

    async function setupQuantumAssembly() {
        clearScene();

        const loader = new THREE.TextureLoader();
        const texture = await loader.loadAsync("/profile-bw.jpg");
        const image = texture.image;

        // Create canvas to sample pixel data
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d")!;
        const size = 128; // Sample density
        canvas.width = size;
        canvas.height = size;
        ctx.drawImage(image, 0, 0, size, size);
        const imgData = ctx.getImageData(0, 0, size, size).data;

        const count = size * size;
        particlePositions = new Float32Array(count * 3);
        targetPositions = new Float32Array(count * 3);
        originalColors = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            const x = (i % size) - size / 2;
            const y = -(Math.floor(i / size) - size / 2);

            // Random start positions (Exploded view)
            particlePositions[i * 3] = (Math.random() - 0.5) * 1000;
            particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 1000;
            particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 1000;

            // Target positions (The Face)
            targetPositions[i * 3] = x * 2;
            targetPositions[i * 3 + 1] = y * 2;
            targetPositions[i * 3 + 2] = 0;

            // Sample brightness for color
            const r = imgData[i * 4] / 255;
            originalColors[i * 3] = r * 0.2; // Dim emerald base
            originalColors[i * 3 + 1] = r; // Vibrant emerald
            originalColors[i * 3 + 2] = r * 0.4;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute(
            "position",
            new THREE.BufferAttribute(particlePositions, 3),
        );
        geometry.setAttribute(
            "color",
            new THREE.BufferAttribute(originalColors, 3),
        );

        const material = new THREE.PointsMaterial({
            size: 1.5,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
        });

        particles = new THREE.Points(geometry, material);
        scene.add(particles);
    }

    function updateQuantumAssembly() {
        if (!particles) return;
        const positions = particles.geometry.attributes.position
            .array as Float32Array;
        const time = Date.now() * 0.001;

        for (let i = 0; i < positions.length / 3; i++) {
            const i3 = i * 3;
            const lerpSpeed = isHovered ? 0.05 + Math.random() * 0.05 : 0.005;

            // Target logic: Form face on hover, drift randomly otherwise
            let tx = targetPositions[i3];
            let ty = targetPositions[i3 + 1];
            let tz = targetPositions[i3 + 2];

            if (!isHovered) {
                tx += Math.sin(time + i) * 100;
                ty += Math.cos(time + i * 0.5) * 100;
                tz += Math.sin(time * 0.5 + i) * 200;
            }

            positions[i3] += (tx - positions[i3]) * lerpSpeed;
            positions[i3 + 1] += (ty - positions[i3 + 1]) * lerpSpeed;
            positions[i3 + 2] += (tz - positions[i3 + 2]) * lerpSpeed;
        }
        particles.geometry.attributes.position.needsUpdate = true;

        // Dynamic FOV/Z-rotation for depth
        particles.rotation.y += 0.003;
        particles.rotation.z = Math.sin(time * 0.2) * 0.1;
    }

    // --- EXPERIMENT 1: HOLOGRAPHIC SCAN (Shader) ---
    let holographicMesh: THREE.Mesh;
    let holographicMaterial: THREE.ShaderMaterial;

    async function setupHolographicScan() {
        clearScene();

        const loader = new THREE.TextureLoader();
        const texture = await loader.loadAsync("/profile-bw.jpg");

        const vertexShader = `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `;

        const fragmentShader = `
            uniform sampler2D uTexture;
            uniform float uTime;
            uniform float uHover;
            varying vec2 vUv;

            void main() {
                vec2 uv = vUv;
                
                // Chromatic Aberration
                float shift = 0.005 * uHover;
                vec4 r = texture2D(uTexture, uv + vec2(shift, 0.0));
                vec4 g = texture2D(uTexture, uv);
                vec4 b = texture2D(uTexture, uv - vec2(shift, 0.0));
                
                vec4 color = vec4(r.r, g.g, b.b, 1.0);
                
                // Scanlines
                float scan = sin(uv.y * 300.0 + uTime * 10.0) * 0.1;
                
                // Hologram Grid
                float grid = (step(0.98, fract(uv.x * 50.0)) + step(0.98, fract(uv.y * 50.0))) * 0.2;

                // Emerald tint
                color.rgb *= vec3(0.2, 1.0, 0.5);
                color.rgb += scan + grid;

                float alpha = texture2D(uTexture, uv).r * (0.2 + uHover * 0.8);
                gl_FragColor = vec4(color.rgb, alpha);
            }
        `;

        holographicMaterial = new THREE.ShaderMaterial({
            vertexShader,
            fragmentShader,
            uniforms: {
                uTexture: { value: texture },
                uTime: { value: 0 },
                uHover: { value: 0 },
            },
            transparent: true,
            blending: THREE.AdditiveBlending,
        });

        const geometry = new THREE.PlaneGeometry(180, 240);
        holographicMesh = new THREE.Mesh(geometry, holographicMaterial);
        scene.add(holographicMesh);
    }

    function updateHolographicScan() {
        if (!holographicMaterial) return;
        holographicMaterial.uniforms.uTime.value += 0.05;
        holographicMaterial.uniforms.uHover.value +=
            ((isHovered ? 1 : 0) - holographicMaterial.uniforms.uHover.value) *
            0.1;

        holographicMesh.rotation.y = Math.sin(Date.now() * 0.001) * 0.1;
    }

    // --- EXPERIMENT 2: NEURAL DECODER (Frame Glitch) ---
    let decodeProgress = $state(0);
    let binaryStream = $state("");

    function updateNeuralDecoder() {
        if (isHovered) {
            decodeProgress = Math.min(100, decodeProgress + 1.5);
            // Generate random bin/hex stream
            const chars = "01ABCDEF";
            let str = "";
            for (let i = 0; i < 20; i++)
                str += chars.charAt(Math.floor(Math.random() * chars.length));
            binaryStream = str;
        } else {
            decodeProgress = Math.max(0, decodeProgress - 2);
            binaryStream = "LOCKED_";
        }
    }

    // --- HELPERS ---
    function clearScene() {
        if (particles) {
            scene.remove(particles);
            particles.geometry.dispose();
            (particles.material as THREE.Material).dispose();
            particles = null!;
        }
        if (holographicMesh) {
            scene.remove(holographicMesh);
            holographicMesh.geometry.dispose();
            (holographicMesh.material as THREE.Material).dispose();
            holographicMesh = null!;
        }
    }

    $effect(() => {
        if (activeExperiment === 0) setupQuantumAssembly();
        if (activeExperiment === 1) setupHolographicScan();
        if (activeExperiment === 2) clearScene(); // Placeholder
    });

    $effect(() => {
        if (activeExperiment === 2) {
            const interval = setInterval(updateNeuralDecoder, 30);
            return () => clearInterval(interval);
        }
    });

    onMount(() => {
        initThree();
        return () => {
            cancelAnimationFrame(frameId);
            renderer?.dispose();
        };
    });
</script>

<svelte:head>
    <title>Face Reveal HP Lab - MT</title>
</svelte:head>

<div
    class="min-h-screen bg-[#020202] text-white font-sans overflow-hidden selection:bg-emerald-500/30"
>
    <!-- UI Layer -->
    <div
        class="absolute inset-0 z-20 pointer-events-none p-8 md:p-16 flex flex-col justify-between"
    >
        <!-- Header -->
        <div
            class="max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-start justify-between gap-8 pointer-events-auto"
        >
            <div class="reveal-header">
                <div
                    class="flex items-center gap-3 text-xs font-mono text-emerald-500 tracking-[0.6em] uppercase mb-4 opacity-50 group"
                >
                    <span
                        class="w-12 h-[1px] bg-emerald-500/30 group-hover:w-20 transition-all"
                    ></span>
                    PROT_REVEAL_V2.0_HP
                </div>
                <h1
                    class="text-6xl md:text-8xl font-black tracking-tighter leading-tight italic uppercase"
                >
                    Reveal <span class="text-transparent stroke-text">LAB</span>
                </h1>
                <p
                    class="text-emerald-500/60 font-mono text-[10px] mt-4 max-w-sm uppercase leading-relaxed"
                >
                    Executing high-fidelity visual reconstruction protocols
                    using Three.js and GLSL shaders. Status: <span
                        class="animate-pulse text-emerald-400"
                        >READY_FOR_EVALUATION</span
                    >
                </p>
            </div>

            <!-- Controls (Floating Glass) -->
            <div
                class="flex gap-2 p-2 bg-emerald-950/10 border border-emerald-500/10 rounded-3xl backdrop-blur-3xl shadow-2xl"
            >
                {#each experiments as exp}
                    <button
                        onclick={() => (activeExperiment = exp.id)}
                        class="relative flex items-center gap-3 px-8 py-4 rounded-2xl transition-all duration-500 group overflow-hidden
                            {activeExperiment === exp.id
                            ? 'bg-emerald-500 text-black'
                            : 'hover:bg-white/5 text-emerald-500/40 hover:text-emerald-400'}"
                    >
                        {#if activeExperiment === exp.id}
                            <div
                                class="absolute inset-0 bg-gradient-to-tr from-emerald-400 to-emerald-600"
                            ></div>
                        {/if}
                        <exp.icon size={16} class="relative z-10" />
                        <span
                            class="relative z-10 text-[10px] font-black uppercase tracking-[0.2em]"
                            >{exp.name}</span
                        >
                    </button>
                {/each}
            </div>
        </div>

        <!-- System Readout -->
        <div
            class="max-w-7xl mx-auto w-full flex justify-between items-end pointer-events-auto"
        >
            <div class="flex flex-col gap-4">
                <div
                    class="flex items-center gap-4 p-4 border-l-2 border-emerald-500/40 bg-emerald-500/[0.02] backdrop-blur-md"
                >
                    <Info size={16} class="text-emerald-500" />
                    <div>
                        <div
                            class="text-[10px] font-bold text-white tracking-widest uppercase"
                        >
                            Kernel Update
                        </div>
                        <div
                            class="text-[9px] font-mono text-emerald-500/60 uppercase"
                        >
                            Switching to WebGL-based rendering for 10/10 visual
                            fidelity.
                        </div>
                    </div>
                </div>
            </div>

            <div
                class="text-right font-mono text-[9px] text-emerald-500/30 tracking-widest uppercase"
            >
                Render_Engine: Three.js r182<br />
                Shader_Model: GLSL 3.0<br />
                Location: Karachi_PK
            </div>
        </div>
    </div>

    <!-- Playground (Centering Wrapper) -->
    <div
        class="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
        <div
            class="relative w-80 h-80 md:w-[500px] md:h-[500px] pointer-events-auto group"
            onmouseenter={() => (isHovered = true)}
            onmouseleave={() => (isHovered = false)}
            role="presentation"
        >
            <!-- Three.js Canvas Container -->
            <div
                bind:this={container}
                class="absolute inset-0 z-10 cursor-crosshair"
            ></div>

            <!-- Experiment 2: Neural Decoder (Managed as HTML Overlay) -->
            {#if activeExperiment === 2}
                <div
                    class="absolute inset-0 rounded-full overflow-hidden bg-black border border-emerald-500/10 z-20"
                    transition:fade
                >
                    <!-- Background Image (Decoded pixels) -->
                    <img
                        src="/profile-bw.jpg"
                        alt="Profile"
                        class="w-full h-full object-cover grayscale transition-all duration-300"
                        style="filter: brightness({0.2 +
                            decodeProgress / 100}) blur({10 -
                            decodeProgress / 10}px) contrast({1 +
                            decodeProgress / 50});"
                    />

                    <!-- Glitch Grid Overlay -->
                    <div
                        class="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-40"
                    >
                        {#each Array(64) as _, i}
                            <div
                                class="border-[0.5px] border-emerald-500/10 flex items-center justify-center text-[6px] font-mono text-emerald-500/20"
                            >
                                {Math.random() > 0.8
                                    ? binaryStream.substring(0, 2)
                                    : ""}
                            </div>
                        {/each}
                    </div>

                    <!-- Decode Readout -->
                    <div
                        class="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]"
                    >
                        <div
                            class="text-[10px] font-mono text-emerald-400 tracking-[0.4em] mb-2"
                        >
                            DECODING: {Math.floor(decodeProgress)}%
                        </div>
                        <div
                            class="w-48 h-1 bg-white/5 rounded-full overflow-hidden border border-white/10"
                        >
                            <div
                                class="h-full bg-emerald-500 transition-all duration-300"
                                style="width: {decodeProgress}%"
                            ></div>
                        </div>
                        <div
                            class="mt-4 text-[8px] font-mono text-emerald-500/40"
                        >
                            DATA_ID: {binaryStream}
                        </div>
                    </div>

                    <!-- Neural Noise -->
                    <div
                        class="absolute inset-0 mix-blend-overlay opacity-20 bg-[url('https://media.giphy.com/media/oEI9uWUicKgS2UzmJC/giphy.gif')] bg-cover"
                    ></div>
                </div>
            {/if}

            <!-- Instruction Overlay -->
            <div
                class="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-64 text-[10px] font-mono text-emerald-500/40 tracking-[0.5em] uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30"
            >
                {#if activeExperiment === 0}
                    [ QUANTUM_STABILIZE_INIT ]
                {:else if activeExperiment === 1}
                    [ SYNC_NEURAL_INTERFACE ]
                {:else}
                    [ EXECUTE_DECODE_PROTOCOL ]
                {/if}
            </div>

            <!-- Orbiting Decorative Elements (Always present) -->
            <div
                class="absolute -inset-10 border border-emerald-500/5 rounded-full animate-spin-slow pointer-events-none z-0"
            ></div>
            <div
                class="absolute -inset-20 border border-emerald-500/5 rounded-full animate-spin-reverse-slower pointer-events-none z-0"
            ></div>
        </div>
    </div>

    <!-- Background Grid -->
    <div class="absolute inset-0 pointer-events-none opacity-20">
        <div
            class="w-full h-full bg-[linear-gradient(to_right,#10b98111_1px,transparent_1px),linear-gradient(to_bottom,#10b98111_1px,transparent_1px)] bg-[size:40px_40px]"
        ></div>
    </div>
</div>

<style>
    :global(body) {
        background: #020202;
    }

    .stroke-text {
        -webkit-text-stroke: 1px rgba(16, 185, 129, 0.4);
    }

    /* Hardware Look */
    .reveal-header h1 {
        text-shadow: 0 0 20px rgba(16, 185, 129, 0.2);
    }
</style>
