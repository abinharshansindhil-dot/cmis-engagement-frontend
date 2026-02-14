import ExternalRegistration from './routes/ExternalRegistration.svelte';
import ExternalLogin from './routes/ExternalLogin.svelte';
import GraduationHandover from './routes/GraduationHandover.svelte';

export const routes = {
  '/': ExternalLogin,
  '/register': ExternalRegistration,
  '/handover': GraduationHandover
};
