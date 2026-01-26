<script lang="ts">
    import { onMount, onDestroy } from "svelte";
    import * as THREE from "three";

    // Props for customization
    export let color = "#00ff88"; // Brand accent or custom color
    export let speed = 0.5;
    export let intensity = 1.0;
    export let density = 1.2;
    export let opacity = 0.4;

    let canvas: HTMLCanvasElement;
    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.OrthographicCamera;
    let material: THREE.ShaderMaterial;
    let animationId: number;

    const vertexShader = `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `;

    const fragmentShader = `
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec3 uColor;
        uniform float uSpeed;
        uniform float uIntensity;
        uniform float uDensity;
        uniform float uOpacity;
        varying vec2 vUv;

        // Simple noise function
        float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            float a = hash(i);
            float b = hash(i + vec2(1.0, 0.0));
            float c = hash(i + vec2(0.0, 1.0));
            float d = hash(i + vec2(1.0, 1.0));
            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        void main() {
            vec2 uv = vUv;
            float time = uTime * uSpeed;
            
            // Base laser beam
            float beam = exp(-15.0 * abs(uv.y - 0.5 + 0.1 * sin(uv.x * 3.0 + time)));
            
            // Volumetric wisps
            float wisp = 0.0;
            for(float i = 1.0; i < 4.0; i++) {
                vec2 shift = vec2(time * 0.2 + i * 0.5, 0.0);
                wisp += noise(uv * vec2(4.0 * i, 1.0) + shift) * (1.0 / i);
            }
            wisp = pow(wisp, 3.0) * uDensity;
            
            // Combine beam and wisps
            float finalAlpha = (beam + wisp * beam) * uIntensity;
            
            // Color grading
            vec3 color = uColor * finalAlpha;
            
            // Fade out edges
            float mask = smoothstep(0.0, 0.2, uv.x) * smoothstep(1.0, 0.8, uv.x);
            
            gl_FragColor = vec4(color, finalAlpha * uOpacity * mask);
        }
    `;

    onMount(() => {
        scene = new THREE.Scene();
        camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
        });

        const geometry = new THREE.PlaneGeometry(2, 2);
        material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uResolution: { value: new THREE.Vector2() },
                uColor: { value: new THREE.Color(color) },
                uSpeed: { value: speed },
                uIntensity: { value: intensity },
                uDensity: { value: density },
                uOpacity: { value: opacity },
            },
            vertexShader,
            fragmentShader,
            transparent: true,
            blending: THREE.AdditiveBlending,
        });

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        const resize = () => {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            renderer.setSize(width, height, false);
            material.uniforms.uResolution.value.set(width, height);
        };

        window.addEventListener("resize", resize);
        resize();

        const animate = (time: number) => {
            material.uniforms.uTime.value = time * 0.001;
            renderer.render(scene, camera);
            animationId = requestAnimationFrame(animate);
        };
        animationId = requestAnimationFrame(animate);
    });

    onDestroy(() => {
        if (typeof window !== "undefined") {
            window.removeEventListener("resize", () => {});
            cancelAnimationFrame(animationId);
        }
        if (renderer) renderer.dispose();
    });

    // Reactive props
    $: if (material) {
        material.uniforms.uColor.value.set(color);
        material.uniforms.uSpeed.value = speed;
        material.uniforms.uIntensity.value = intensity;
        material.uniforms.uDensity.value = density;
        material.uniforms.uOpacity.value = opacity;
    }
</script>

<canvas bind:this={canvas} class="w-full h-full pointer-events-none"></canvas>

<style>
    canvas {
        display: block;
    }
</style>
