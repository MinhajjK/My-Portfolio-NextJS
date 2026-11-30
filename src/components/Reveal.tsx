'use client';

import { useEffect } from 'react';

// Marks each [data-reveal] block once its top has come within the lower part of the screen, so its
// children rise in turn (see globals.css). Checking on scroll, rather than with an IntersectionObserver,
// also catches blocks jumped over by an anchor link or a fast fling, which would otherwise stay hidden.
export default function Reveal() {
  useEffect(() => {
    let pending = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );
    let frame = 0;

    const check = () => {
      frame = 0;
      const line = window.innerHeight * 0.9;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < line) {
          el.setAttribute('data-in', '');
          return false;
        }
        return true;
      });
      if (!pending.length) window.removeEventListener('scroll', onScroll);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
