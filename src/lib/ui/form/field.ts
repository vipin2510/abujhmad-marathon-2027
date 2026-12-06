// Shared look for text-like controls (TextField, Picker).
export const controlClass =
	'block h-13 w-full rounded-control border bg-surface-raised px-4 text-body text-text placeholder:text-text-subtle transition-colors focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-focus disabled:bg-surface-sunken disabled:text-text-muted';

export const controlBorder = (invalid: boolean) =>
	invalid ? 'border-danger' : 'border-line-strong hover:border-text-muted';
