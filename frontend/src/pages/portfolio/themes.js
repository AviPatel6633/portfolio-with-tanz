import { lazy } from 'react';

// Every public theme receives the same `data` prop: { about, projects, skills, experiences, settings }.
// To add a theme: create a component, register it here, and add it to the settings enum in the API.
export const THEMES = {
  brutalist: lazy(() => import('./HomeBrutalist')),
  glass: lazy(() => import('./Home')),
  cyberpunk: lazy(() => import('./HomeCyberpunk')),
  bento: lazy(() => import('./HomeBento')),
};
