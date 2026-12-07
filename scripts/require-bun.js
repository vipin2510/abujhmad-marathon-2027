// Runs as `preinstall`: this project is installed and run with Bun only.
// npm, pnpm and yarn stop here instead of writing a second lockfile.
const agent = process.env.npm_config_user_agent ?? '';
if (!process.versions.bun && !agent.startsWith('bun/')) {
	console.error(
		'\n  This project uses Bun. Install it from https://bun.sh, then run:\n\n    bun install\n'
	);
	process.exit(1);
}
