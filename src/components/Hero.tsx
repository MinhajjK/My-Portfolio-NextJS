import { hero } from '@/lib/content';

import Icon from '@/components/Icon';

import Image from 'next/image';

// Night above, the sun setting behind the portrait. Name, role and one calm paragraph on the left;
// the person standing on the right.
export default function Hero() {
  const cutout = Boolean(hero.portraitCutout);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <h1 id="hero-title" className="hero__name">
          <span className="mask">
            <span>{hero.firstName}</span>
          </span>
          <span className="mask">
            <span style={{ animationDelay: '110ms' }}>{hero.lastName}</span>
          </span>
        </h1>
        <p className="hero__role">{hero.role}</p>
        <p className="hero__intro">{hero.intro}</p>
        <div className="hero__actions">
          <a className="btn" href="#contact">
            Start your project
            <Icon name="arrowRight" />
          </a>
          <a className="pill pill--outline" href="#work">
            See my work
            <Icon name="arrowDown" />
          </a>
        </div>
        <p className="hero__meta">
          <span className="hero__status">
            <span className="live-dot" aria-hidden="true" />
            {hero.status}
          </span>
          <span className="hero__recent">
            Recent work:{' '}
            {hero.recent.map((r, i) => (
              <span key={r.name}>
                <a href={r.href}>{r.name}</a>
                {i < hero.recent.length - 1 ? ', ' : ''}
              </span>
            ))}
          </span>
        </p>
      </div>

      <div className="hero__stage" aria-hidden="true">
        <div className="hero__sun" />
        <div
          className={
            cutout ? 'hero__portrait hero__portrait--cutout' : 'hero__portrait'
          }
        >
          <Image
            src={cutout ? hero.portraitCutout : hero.portrait}
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 90vw, 45vw"
          />
        </div>
      </div>
    </section>
  );
}
