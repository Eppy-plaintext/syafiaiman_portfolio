import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

function addDesktopMotion(main) {
  const lenis = new Lenis({ lerp: 0.14 });
  const tick = (time) => lenis.raf(time * 1000);
  const unsubscribe = lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);

  const syncScrollLock = () => {
    if (document.body.matches('.modal-open, .nav-open')) {
      lenis.stop();
    } else {
      lenis.start();
    }
  };
  const scrollLock = new MutationObserver(syncScrollLock);
  scrollLock.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  syncScrollLock();

  let spotlightFrame = 0;
  const moveSpotlight = (event) => {
    const card = event.target.closest?.('[data-spotlight]');
    if (!card || event.pointerType === 'touch') return;

    cancelAnimationFrame(spotlightFrame);
    spotlightFrame = requestAnimationFrame(() => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
      card.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
    });
  };
  main.addEventListener('pointermove', moveSpotlight, { passive: true });

  // Native Tab navigation must bring the focused control into view immediately.
  const revealFocus = (event) => {
    const control = event.target;
    if (!control.matches?.(':focus-visible')) return;
    const bounds = control.getBoundingClientRect();
    const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
    if (bounds.top < headerHeight + 8 || bounds.bottom > window.innerHeight - 8) {
      lenis.scrollTo(window.scrollY + bounds.top - headerHeight - 24, { immediate: true, force: true });
    }
  };
  main.addEventListener('focusin', revealFocus);

  return () => {
    main.removeEventListener('pointermove', moveSpotlight);
    main.removeEventListener('focusin', revealFocus);
    cancelAnimationFrame(spotlightFrame);
    scrollLock.disconnect();
    unsubscribe();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

export function enablePortfolioMotion(main) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia(main);

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const entrance = gsap.timeline({ defaults: { ease: 'power2.out', clearProps: 'opacity,transform' } });
    entrance
      .from(main.querySelector('.hero-kicker'), { opacity: 0.7, y: 8, duration: 0.4 })
      .from(main.querySelectorAll('.hero-line'), { opacity: 0.65, y: 24, duration: 0.7, stagger: 0.1 }, 0.08)
      .from(main.querySelector('.hero-bottom'), { opacity: 0.7, y: 12, duration: 0.5 }, 0.35)
      .from(main.querySelector('.hero-foot'), { opacity: 0.75, y: 8, duration: 0.4 }, 0.6);
    main.querySelectorAll('[data-scroll-reveal]').forEach((item) => {
      gsap.from(item, {
        opacity: 0.85,
        y: 10,
        duration: 0.42,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: item, start: 'top 92%', once: true },
      });
    });
  });

  media.add(
    '(min-width: 841px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    () => addDesktopMotion(main),
  );

  let disposed = false;
  document.fonts?.ready.then(() => { if (!disposed) ScrollTrigger.refresh(); });
  return () => {
    disposed = true;
    media.revert();
  };
}
