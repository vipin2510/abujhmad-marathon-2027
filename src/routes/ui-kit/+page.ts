import { dev } from '$app/env';
import { error } from '@sveltejs/kit';

// Living style guide — available in development only.
export const load = () => {
	if (!dev) error(404, 'Not found');
};
