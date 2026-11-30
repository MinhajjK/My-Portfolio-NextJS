'use client';

import { facts, statement } from '@/lib/content';

import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useRef } from 'react';

function Word({
  word,
  index,
  total,
  progress,
  still,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const start = index / total;
  const opacity = useTransform(progress, [start, start + 1 / total], [0.16, 1]);
  return (
    <motion.span style={still ? undefined : { opacity }}>{word} </motion.span>
  );
}

// The statement lights up word by word as it scrolls through the screen.
export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = !!useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  });
  const words = statement.split(' ');

  return (
    <section className="statement section" aria-labelledby="statement-title">
      <h2 id="statement-title" className="sr-only">
        What I do
      </h2>
      <p ref={ref} className="statement__text">
        {words.map((w, i) => (
          <Word
            key={i}
            word={w}
            index={i}
            total={words.length}
            progress={scrollYProgress}
            still={still}
          />
        ))}
      </p>
      <dl className="facts" data-reveal>
        {facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
