'use client';

import { author } from '@/lib/content';

import Icon from '@/components/Icon';

import { useEffect, useState } from 'react';

// Clear over the red hero, a black bar once the page has scrolled.
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="bar" data-scrolled={scrolled}>
      <div className="bar__inner">
        <a
          className="signature"
          href="#main"
          aria-label="Minhaj Khalil, back to top"
        >
          Minhaj Khalil
        </a>
        <nav aria-label="Main" className="bar__nav">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href={author.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
          <a className="pill pill--light" href="#contact">
            Start your project
            <Icon name="arrowRight" />
          </a>
        </nav>
      </div>
    </header>
  );
}
