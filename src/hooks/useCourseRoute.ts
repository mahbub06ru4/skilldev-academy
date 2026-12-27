import { useSyncExternalStore } from 'react';

const subscribe = (notify: () => void) => {
  window.addEventListener('hashchange', notify);
  return () => window.removeEventListener('hashchange', notify);
};

/** Slug of the open course page, or null on the home page. Hash routing needs no server on GitHub Pages. */
export const useCourseRoute = () =>
  useSyncExternalStore(subscribe, () => window.location.hash.match(/^#\/course\/([a-z0-9-]+)$/)?.[1] ?? null);
