import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger, prefersReducedMotion, setLenis, getLenis } from '../lib/scroll';

/**
 * Single scroll authority. Lenis drives the page; ScrollTrigger is updated
 * from Lenis and Lenis is ticked from gsap's ticker, so there is exactly one
 * rAF loop and one source of scroll truth. Nothing else may touch scroll.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reduced motion: native scroll, no smoothing. ScrollTrigger still works
    // for the short-fade fallbacks used in later milestones.
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ autoRaf: false });
    lenis.on('scroll', ScrollTrigger.update);
    setLenis(lenis);

    const tick = (time: number) => {
      lenis.raf(time * 1000); // gsap ticker time is seconds; Lenis wants ms
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      setLenis(null);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Route-change reset. Deliberately a plain effect, not useLayoutEffect:
  // @gsap/react's useGSAP registers/reverts its ScrollTriggers via
  // useLayoutEffect, and React flushes all layout effects bottom-up before
  // any passive effect runs — so by the time this fires, the outgoing page's
  // triggers are already reverted and the incoming page's are already
  // registered. Refreshing here (not sooner) is what avoids inheriting a
  // stale pin-spacer measurement from the page that just unmounted.
  useEffect(() => {
    const lenis = getLenis();
    // Lenis owns scroll position once it exists; a raw window.scrollTo would
    // jump the page and then get yanked back on Lenis's next tick. Only the
    // reduced-motion path (no Lenis instance) uses the native call.
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);

    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <>{children}</>;
}
