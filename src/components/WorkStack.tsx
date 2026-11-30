'use client';

import { type Project, projects } from '@/lib/content';

import Icon from '@/components/Icon';
import ScreenPlate from '@/components/ScreenPlate';

import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useRef } from 'react';

// The card's picture: its cover screens layered, each named, so a visitor can tell the landing
// page from the dashboard at a glance.
function Cover({ project }: { project: Project }) {
  const screens = project.cover
    .map((id) => project.screens.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className={`cover cover--${screens.length}`}>
      {screens.map((s, i) => (
        <figure
          key={s.id}
          className={`cover__item cover__item--${i + 1}${
            s.phone ? ' cover__item--phone' : ''
          }`}
        >
          <ScreenPlate screen={s} sizes="(max-width: 900px) 90vw, 40vw" />
          {screens.length > 1 && (
            <figcaption className="cover__label">
              <strong>{s.name}</strong>
              <span>{s.tag}</span>
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

function Card({
  project,
  index,
  total,
  progress,
  still,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  // Each card shrinks a little as the cards after it slide over.
  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, 1 - (total - 1 - index) * 0.035]
  );
  const hasGallery = project.screens.length > 2;

  return (
    <li className="work__slot" style={{ top: `calc(96px + ${index * 22}px)` }}>
      <motion.article
        className="card"
        id={project.id}
        aria-labelledby={`${project.id}-title`}
        style={still ? undefined : { scale }}
      >
        <div className="card__text">
          <h3 className="card__name" id={`${project.id}-title`}>
            {project.name}
          </h3>
          <p className="card__summary">{project.summary}</p>
          <p className="card__meta">
            {[project.client, project.role, project.years].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </p>
          <p className="card__intro">{project.intro}</p>
          <ul className="card__stack" aria-label="Built with">
            {project.stack.split(', ').map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="card__links">
            {project.links.map((l) => (
              <a
                key={l.href}
                className="pill pill--dark"
                href={l.href}
                target="_blank"
                rel="noreferrer"
              >
                {l.label}
                <Icon name="external" />
              </a>
            ))}
            {hasGallery && (
              <a className="pill pill--ghost" href={`#screens-${project.id}`}>
                See all {project.screens.length} screens
                <Icon name="arrowDown" />
              </a>
            )}
          </p>
        </div>
        <Cover project={project} />
      </motion.article>
    </li>
  );
}

export default function WorkStack() {
  const ref = useRef<HTMLOListElement>(null);
  const still = !!useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <div className="section-head" data-reveal>
        <h2 id="work-title">Selected work</h2>
        <p>
          Products I designed and built, shown with their real screens. Two sit
          behind a sign-in, so this is the only place to see them.
        </p>
      </div>
      <ol className="work__list" ref={ref}>
        {projects.map((p, i) => (
          <Card
            key={p.id}
            project={p}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
            still={still}
          />
        ))}
      </ol>
    </section>
  );
}
