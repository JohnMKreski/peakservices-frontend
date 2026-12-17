import { ApplicationConfig, inject, provideZoneChangeDetection } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { provideHttpClient, withFetch } from '@angular/common/http';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  ViewTransitionInfo,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

/** Top-level route path of a navigation snapshot ('' = home). */
function topLevelPath(root: ActivatedRouteSnapshot): string | undefined {
  return root.firstChild?.routeConfig?.path;
}

function isSection(path: string | undefined): boolean {
  return path === 'geek' || path === 'productions';
}

/**
 * Home → section raises the splash "curtain" into the header; section → home
 * drops it back down. Tags <html> with a class for the duration of the
 * transition so styles.css can style just those transitions.
 */
function markCurtainTransition({ transition, from, to }: ViewTransitionInfo): void {
  const fromPath = topLevelPath(from);
  const toPath = topLevelPath(to);

  let cls: string | null = null;
  if (fromPath === '' && isSection(toPath)) cls = 'vt-curtain-up';
  else if (isSection(fromPath) && toPath === '') cls = 'vt-curtain-down';
  if (!cls) return;

  const root = inject(DOCUMENT).documentElement;
  root.classList.add(cls);
  transition.finished.finally(() => root.classList.remove(cls));
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      withViewTransitions({ onViewTransitionCreated: markCurtainTransition }),
    ),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
  ],
};
