#!/usr/bin/env node
// ============================================================================
// lint:ui — keeps routes and patterns composed from the UI kit.
// In src/routes/** and src/lib/patterns/** (.svelte markup only):
//   1. no raw HTML elements (use VStack/HStack/Box/Text/Button/… with `as`)
//   2. no class= / style= attributes
//   3. no direct DOM access (document., querySelector, createElement)
//   4. no hex colours
//   5. no emoji in markup
// Escape hatch: put `ui-lint-ignore: <reason>` in a comment on the same line.
// ============================================================================
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const DIRS = ['src/routes', 'src/lib/patterns'];

const RAW_TAGS = [
	'div',
	'span',
	'section',
	'article',
	'aside',
	'header',
	'footer',
	'main',
	'nav',
	'p',
	'h1',
	'h2',
	'h3',
	'h4',
	'h5',
	'h6',
	'a',
	'button',
	'input',
	'select',
	'textarea',
	'label',
	'form',
	'img',
	'video',
	'picture',
	'ul',
	'ol',
	'li',
	'dl',
	'dt',
	'dd',
	'table',
	'figure',
	'figcaption',
	'strong',
	'em',
	'b',
	'i',
	'br',
	'hr',
	'svg'
];
const RULES = [
	{
		name: 'raw-element',
		re: new RegExp(`<(${RAW_TAGS.join('|')})(\\s|>|/)`, 'g'),
		msg: 'Raw HTML element; use a $lib/ui view (pick the tag with `as`)'
	},
	{
		name: 'class-attr',
		re: /\s(class|style)(=|:)/g,
		msg: 'class/style attribute; use view props instead'
	},
	{
		name: 'hex-colour',
		re: /#[0-9a-fA-F]{3,8}\b/g,
		msg: 'Hex colour; use a semantic token in $lib/ui'
	},
	{ name: 'emoji', re: /\p{Extended_Pictographic}/gu, msg: 'Emoji; use <Icon> or <Illustration>' }
];
const SCRIPT_RULES = [
	{
		name: 'dom-access',
		re: /\b(document\.|querySelector|createElement|getElementById)/g,
		msg: 'Direct DOM access; build it as a $lib/ui view'
	}
];

function walk(dir) {
	return readdirSync(dir).flatMap((f) => {
		const p = join(dir, f);
		return statSync(p).isDirectory() ? walk(p) : p.endsWith('.svelte') ? [p] : [];
	});
}

/** Split a .svelte file into script and markup, blanking the other part to keep line numbers. */
function split(src) {
	const blank = (s) => s.replace(/[^\n]/g, ' ');
	const blocks = /<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g;
	const markup = src
		.replace(blocks, blank)
		.replace(/<!--[\s\S]*?-->/g, blank)
		.replace(/<svelte:head>[\s\S]*?<\/svelte:head>/g, blank);
	let script = '';
	let last = 0;
	for (const m of src.matchAll(/<script[\s\S]*?<\/script>/g)) {
		script += blank(src.slice(last, m.index)) + m[0];
		last = m.index + m[0].length;
	}
	return { markup, script };
}

const problems = [];
for (const dir of DIRS) {
	for (const file of walk(join(ROOT, dir))) {
		const src = readFileSync(file, 'utf8');
		const lines = src.split('\n');
		const { markup, script } = split(src);
		const check = (text, rules) => {
			for (const rule of rules) {
				for (const m of text.matchAll(rule.re)) {
					const line = text.slice(0, m.index).split('\n').length;
					if (lines[line - 1]?.includes('ui-lint-ignore')) continue;
					problems.push(
						`${relative(ROOT, file)}:${line}  ${rule.name}  ${rule.msg}  →  ${lines[line - 1].trim()}`
					);
				}
			}
		};
		check(markup, RULES);
		check(script, SCRIPT_RULES);
	}
}

if (problems.length) {
	console.error(`lint:ui found ${problems.length} problem(s):\n`);
	for (const p of problems) console.error('  ' + p);
	process.exit(1);
}
console.log('lint:ui ✓ routes and patterns are composed from $lib/ui');
