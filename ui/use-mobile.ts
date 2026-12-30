import { useSyncExternalStore } from 'react';

// Just under Tailwind's `md` breakpoint: there panels come up from the bottom instead of in from the side.
const NARROW = '(max-width: 767.98px)';

const subscribe = (changed: () => void) => {
  const query = window.matchMedia(NARROW);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
};

export const useIsMobile = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(NARROW).matches,
    () => false,
  );
