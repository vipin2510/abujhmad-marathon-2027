import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
	// Load .env (all keys, no prefix filter) into process.env so server code can
	// read it in dev & build. On Vercel the vars are already in process.env.
	Object.assign(process.env, loadEnv(mode, process.cwd(), ''));

	return {
		plugins: [
			tailwindcss(),
			sveltekit({
				compilerOptions: {
					// Force runes mode for the project, except for libraries.
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes('node_modules') ? undefined : true
				},
				// Run serverless functions in Mumbai — co-located with Supabase,
				// Razorpay and EventLoop (all in India) to cut cross-region latency.
				adapter: adapter({ regions: ['bom1'] }),
				alias: { $lib: 'src/lib' }
			})
		]
	};
});
