import { inject } from '@angular/core';
import { Router, type CanMatchFn } from '@angular/router';

import { PreferencesStore } from '../session/preferences.store';
import { SessionStore } from '../session/session.store';

/* Every inject() runs before the first await: past it the guard is out of its injection context (NG0203). */
export const sessionReady: CanMatchFn = async () => {
  const store = inject(SessionStore);
  const router = inject(Router);
  if (store.status() === 'idle') await store.load();
  return store.status() === 'unauthenticated' ? router.createUrlTree(['/sign-in']) : true;
};

export const signedOut: CanMatchFn = async () => {
  const store = inject(SessionStore);
  const router = inject(Router);
  const preferences = inject(PreferencesStore);
  if (store.status() === 'idle') await store.load();
  return store.status() === 'ready'
    ? router.createUrlTree([preferences.preferences().startRoute])
    : true;
};
