import { useEffect, useState } from 'react';

export const BREAKPOINTS = {
  mobileMax: 767,
  tabletMin: 768,
  tabletMax: 1023,
  desktopMin: 1024,
} as const;

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    setMatches(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export function useBreakpoint() {
  const isTablet = useMediaQuery(
    `(min-width: ${BREAKPOINTS.tabletMin}px) and (max-width: ${BREAKPOINTS.tabletMax}px)`
  );
  const isDesktop = useMediaQuery(`(min-width: ${BREAKPOINTS.desktopMin}px)`);
  const isMobile = !isTablet && !isDesktop;

  return {
    isMobile,
    isTablet,
    isDesktop,
    current: isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile',
  } as const;
}

