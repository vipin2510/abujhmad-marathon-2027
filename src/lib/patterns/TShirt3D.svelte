<script lang="ts">
	import { onMount } from 'svelte';

	let {
		src = '/models/tshirt.glb',
		class: className = '',
		autoRotate = true,
		ariaLabel = 'Interactive 3D view of the official AbujhMAD Marathon 2027 T-shirt'
	}: { src?: string; class?: string; autoRotate?: boolean; ariaLabel?: string } = $props();

	let container: HTMLDivElement;
	let loading = $state(true);
	let progress = $state(0);
	let failed = $state(false);

	onMount(() => {
		let disposed = false;
		let started = false;
		let cleanup = () => {};

		// Defer the heavy work (three.js + GLB) until the viewer nears the viewport.
		const initObserver = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting && !started) {
					started = true;
					initObserver.disconnect();
					init();
				}
			},
			{ rootMargin: '300px' }
		);
		initObserver.observe(container);

		async function init() {
			const THREE = await import('three');
			const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
			const { DRACOLoader } = await import('three/examples/jsm/loaders/DRACOLoader.js');
			const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
			const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
			if (disposed) return;

			const renderer = new THREE.WebGLRenderer({
				antialias: true,
				alpha: true,
				powerPreference: 'high-performance'
			});
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
			renderer.toneMapping = THREE.ACESFilmicToneMapping;
			renderer.toneMappingExposure = 1.05;
			renderer.outputColorSpace = THREE.SRGBColorSpace;
			const canvas = renderer.domElement;
			canvas.style.width = '100%';
			canvas.style.height = '100%';
			canvas.style.display = 'block';
			canvas.style.touchAction = 'pan-y'; // vertical swipe scrolls the page; horizontal rotates
			canvas.style.cursor = 'grab';
			canvas.addEventListener('pointerdown', () => (canvas.style.cursor = 'grabbing'));
			canvas.addEventListener('pointerup', () => (canvas.style.cursor = 'grab'));
			container.appendChild(canvas);

			const scene = new THREE.Scene();

			// Soft studio reflections without needing an external HDRI file.
			const pmrem = new THREE.PMREMGenerator(renderer);
			scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

			const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
			camera.position.set(0, 0, 5);

			const key = new THREE.DirectionalLight(0xffffff, 1.15);
			key.position.set(2, 3, 4);
			scene.add(key);
			const fill = new THREE.DirectionalLight(0xffffff, 0.35);
			fill.position.set(-3, 1, -2);
			scene.add(fill);
			scene.add(new THREE.AmbientLight(0xffffff, 0.2));

			const controls = new OrbitControls(camera, canvas);
			controls.enableDamping = true;
			controls.dampingFactor = 0.08;
			controls.enablePan = false;
			controls.autoRotate = autoRotate;
			controls.autoRotateSpeed = 1.1;
			controls.minPolarAngle = Math.PI * 0.12;
			controls.maxPolarAngle = Math.PI * 0.88;

			// Pause auto-rotate while the user interacts, resume after a short idle.
			let idle: ReturnType<typeof setTimeout>;
			controls.addEventListener('start', () => {
				controls.autoRotate = false;
				clearTimeout(idle);
			});
			controls.addEventListener('end', () => {
				idle = setTimeout(() => {
					if (autoRotate) controls.autoRotate = true;
				}, 2500);
			});

			const draco = new DRACOLoader();
			draco.setDecoderPath('/draco/');
			const loader = new GLTFLoader();
			loader.setDRACOLoader(draco);

			loader.load(
				src,
				(gltf) => {
					if (disposed) return;
					const model = gltf.scene;
					// Auto-center + auto-fit so any model scale/position looks right.
					const box = new THREE.Box3().setFromObject(model);
					const size = box.getSize(new THREE.Vector3());
					const center = box.getCenter(new THREE.Vector3());
					model.position.sub(center);
					scene.add(model);

					const maxDim = Math.max(size.x, size.y, size.z);
					const fitDist = maxDim / 2 / Math.tan((camera.fov * Math.PI) / 180 / 2);
					const dist = fitDist * 1.45;
					camera.position.set(0, 0, dist);
					camera.near = dist / 100;
					camera.far = dist * 100;
					camera.updateProjectionMatrix();
					controls.minDistance = dist * 0.65;
					controls.maxDistance = dist * 1.8;
					controls.target.set(0, 0, 0);
					controls.update();
					loading = false;
				},
				(ev) => {
					if (ev.total) progress = Math.round((ev.loaded / ev.total) * 100);
				},
				(err) => {
					console.error('[TShirt3D] load failed', err);
					failed = true;
					loading = false;
				}
			);

			const resize = () => {
				const w = container.clientWidth;
				const h = container.clientHeight;
				if (!w || !h) return;
				renderer.setSize(w, h, false);
				camera.aspect = w / h;
				camera.updateProjectionMatrix();
			};
			const ro = new ResizeObserver(resize);
			ro.observe(container);
			resize();

			// Only render while on screen (saves battery/GPU).
			let visible = true;
			const vis = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.02 });
			vis.observe(container);

			let raf = 0;
			const tick = () => {
				raf = requestAnimationFrame(tick);
				if (!visible) return;
				controls.update();
				renderer.render(scene, camera);
			};
			tick();

			cleanup = () => {
				cancelAnimationFrame(raf);
				clearTimeout(idle);
				ro.disconnect();
				vis.disconnect();
				controls.dispose();
				draco.dispose();
				pmrem.dispose();
				scene.traverse((o) => {
					const mesh = o as THREE.Mesh;
					mesh.geometry?.dispose?.();
					const mat = mesh.material;
					if (mat) {
						const mats = Array.isArray(mat) ? mat : [mat];
						for (const m of mats) {
							for (const v of Object.values(m)) {
								if ((v as THREE.Texture)?.isTexture) (v as THREE.Texture).dispose();
							}
							m.dispose();
						}
					}
				});
				renderer.dispose();
				canvas.remove();
			};
		}

		return () => {
			disposed = true;
			initObserver.disconnect();
			cleanup();
		};
	});
</script>

<div class="tshirt3d {className}" bind:this={container} role="img" aria-label={ariaLabel}>
	{#if loading && !failed}
		<div class="tshirt3d__overlay">
			<div class="tshirt3d__spinner" aria-hidden="true"></div>
			<span>{progress ? `Loading 3D… ${progress}%` : 'Loading 3D…'}</span>
		</div>
	{/if}
	{#if failed}
		<div class="tshirt3d__overlay tshirt3d__overlay--err">3D preview unavailable</div>
	{/if}
	{#if !loading && !failed}
		<div class="tshirt3d__hint" aria-hidden="true">Drag to rotate · scroll to zoom</div>
	{/if}
</div>

<style>
	.tshirt3d {
		position: relative;
		width: 100%;
		aspect-ratio: 1 / 1;
		border-radius: 1rem;
		overflow: hidden;
		background: radial-gradient(circle at 50% 35%, rgba(255, 255, 255, 0.06), transparent 70%);
	}
	.tshirt3d__overlay {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		font-size: 0.85rem;
		color: var(--color-muted, #94a3b8);
		pointer-events: none;
	}
	.tshirt3d__overlay--err {
		color: #ef4444;
	}
	.tshirt3d__spinner {
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		border: 3px solid rgba(148, 163, 184, 0.25);
		border-top-color: var(--color-accent, #14b8a6);
		animation: tshirt3d-spin 0.8s linear infinite;
	}
	.tshirt3d__hint {
		position: absolute;
		bottom: 0.6rem;
		left: 50%;
		transform: translateX(-50%);
		font-size: 0.7rem;
		letter-spacing: 0.02em;
		color: var(--color-muted, #94a3b8);
		background: rgba(0, 0, 0, 0.25);
		padding: 0.2rem 0.6rem;
		border-radius: 999px;
		opacity: 0.7;
		pointer-events: none;
	}
	@keyframes tshirt3d-spin {
		to {
			transform: rotate(360deg);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.tshirt3d__spinner {
			animation-duration: 2s;
		}
	}
</style>
