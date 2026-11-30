'use client';

import { projects } from '@/lib/content';

import Icon from '@/components/Icon';
import ScreenPlate from '@/components/ScreenPlate';

import { useEffect, useRef, useState } from 'react';

// Every screen of the larger builds, one project at a time, in a row you can swipe or step through.
const deep = projects.filter((p) => p.screens.length > 2);

export default function Gallery() {
  const [tab, setTab] = useState(deep[0].id);
  const track = useRef<HTMLOListElement>(null);
  const project = deep.find((p) => p.id === tab) ?? deep[0];

  // "See all screens" links from the cards land here with the right project selected.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace('#screens-', '');
      if (deep.some((p) => p.id === id)) setTab(id);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
  }, [tab]);

  const step = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const item = t.querySelector('li');
    const w = item ? item.getBoundingClientRect().width + 24 : t.clientWidth;
    t.scrollBy({ left: dir * w, behavior: 'smooth' });
  };

  return (
    <section
      className="gallery section"
      aria-labelledby="gallery-title"
      id="screens"
    >
      {deep.map((p) => (
        <span key={p.id} id={`screens-${p.id}`} className="anchor" />
      ))}
      <div className="section-head" data-reveal>
        <h2 id="gallery-title">Inside the builds</h2>
        <p>
          Every screen of the two largest systems, from the public page to the
          parts no visitor ever sees.
        </p>
      </div>

      <div className="gallery__bar">
        <div className="tabs" role="tablist" aria-label="Project">
          {deep.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={p.id === tab}
              aria-controls="gallery-track"
              className="tab"
              onClick={() => setTab(p.id)}
            >
              {p.name}
              <span className="tab__count">{p.screens.length}</span>
            </button>
          ))}
        </div>
        <div className="gallery__steps">
          <button
            type="button"
            className="round-btn"
            aria-label="Previous screen"
            onClick={() => step(-1)}
          >
            <Icon name="arrowLeft" />
          </button>
          <button
            type="button"
            className="round-btn"
            aria-label="Next screen"
            onClick={() => step(1)}
          >
            <Icon name="arrowRight" />
          </button>
        </div>
      </div>

      <ol
        className="gallery__track"
        id="gallery-track"
        ref={track}
        key={project.id}
      >
        {project.screens.map((s) => (
          <li key={s.id} className="gallery__item">
            <ScreenPlate screen={s} sizes="(max-width: 900px) 86vw, 760px" />
            <div className="gallery__caption">
              <h3>{s.name}</h3>
              <p className="gallery__tag">{s.tag}</p>
              <p className="gallery__body">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
