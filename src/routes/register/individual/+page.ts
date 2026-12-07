// Registration is individual-only now; the form lives at /register.
import { redirect } from '@sveltejs/kit';

export const load = () => redirect(308, '/register');
