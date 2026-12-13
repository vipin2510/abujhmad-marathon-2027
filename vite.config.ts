import adapterVercel from '@sveltejs/adapter-vercel';
import adapterNode from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
	// Load .env (all keys, no prefix filter) into process.env so server code can
	// read it in dev & build. On Vercel the vars are already in process.env.
	Object.assign(process.env, loadEnv(mode, process.cwd(), ''));

	// ADAPTER=node → standalone Node server (VPS). Otherwise Vercel (default).
	const adapter =
		process.env.ADAPTER === 'node' ? adapterNode() : adapterVercel({ regions: ['bom1'] });

	return {
		plugins: [
			tailwindcss(),
			sveltekit({
				compilerOptions: {
					// Force runes mode for the project, except for libraries.
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes('node_modules') ? undefined : true
				},
				adapter,
				alias: { $lib: 'src/lib' }
			})
		]
	};
});
