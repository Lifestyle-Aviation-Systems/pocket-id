import UserService from '#lib/services/user-service.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url }) => ({
	// Where someone goes on to sign in with the new passkey, when an app sent them here to make one
	redirect: url.searchParams.get('redirect'),
	// Users who get login codes by email still have a way back in, so their preferences decide whether skipping needs a warning
	preferences: await new UserService().getCurrentPreferences()
});
