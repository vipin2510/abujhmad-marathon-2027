// Runs on `git commit` (via .husky/pre-commit) against staged files only.
export default {
	'*.{js,ts,svelte}': ['eslint --fix', 'prettier --write'],
	'*.{css,json,md,html,yml,yaml}': 'prettier --write',
	// The view-kit rule (no raw HTML/classes in routes & patterns) checks the whole tree.
	'src/{routes,lib/patterns}/**/*.svelte': () => 'bun scripts/lint-ui.mjs'
};
