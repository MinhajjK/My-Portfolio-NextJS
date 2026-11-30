import {
  about,
  author,
  contact,
  hero,
  marquee,
  projects,
  services,
} from '@/lib/content';

import ContactForm from '@/components/ContactForm';
import CopyEmail from '@/components/CopyEmail';
import Gallery from '@/components/Gallery';
import Hero from '@/components/Hero';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import SiteHeader from '@/components/SiteHeader';
import WorkStack from '@/components/WorkStack';

import Image from 'next/image';

// One accent per service, taken from the site's sunset palette.
const SERVICE_ACCENTS = ['#ef4720', '#b5325a', '#c57e3c', '#d72f3c', '#f39696'];

function Marquee() {
  const row = marquee.map((m) => (
    <span key={m} className="marquee__item">
      {m}
    </span>
  ));
  return (
    <div className="marquee" aria-label={marquee.join(', ')} role="img">
      <div className="marquee__track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Reveal />
      <SiteHeader />

      <main id="main">
        <Hero />
        <Marquee />
        <WorkStack />
        <Gallery />

        {/* What I can build: four rows that light up red. */}
        <section
          className="services section"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="section-head" data-reveal>
            <h2 id="services-title">What I can build for you</h2>
            <p>
              One engineer from the first screen to the database, so nothing is
              lost between a designer, a front end and a back end.
            </p>
          </div>
          <ul className="services__list">
            {services.map((s, i) => (
              <li key={s.name} data-reveal>
                <a
                  className="service"
                  href="#contact"
                  style={
                    {
                      '--accent': SERVICE_ACCENTS[i % SERVICE_ACCENTS.length],
                    } as React.CSSProperties
                  }
                >
                  <span className="service__name">
                    <span className="service__dot" aria-hidden="true" />
                    {s.name}
                  </span>
                  <span className="service__body">{s.body}</span>
                  <span className="service__stack">
                    {s.stack.split(', ').map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </span>
                  <span className="service__go" aria-hidden="true">
                    <Icon name="arrowRight" size={20} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* About: the person, the record and the tools, on a light page. */}
        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about__inner">
            <div className="about__portrait" data-reveal>
              <div className="portrait">
                <Image
                  src="/work/portrait-cutout.webp"
                  alt="Minhaj Khalil"
                  fill
                  sizes="(max-width: 900px) 90vw, 34vw"
                />
              </div>
            </div>
            <div className="about__text">
              <div className="about__intro" data-reveal>
                <h2 id="about-title">{about.heading}</h2>
                <p className="lead">{about.lead}</p>
                <p>{about.body}</p>
                <a
                  className="pill pill--dark"
                  href={author.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  Download my resume
                  <Icon name="download" />
                </a>
              </div>

              <div className="about__block" data-reveal>
                <h3>Experience</h3>
                <ul className="jobs">
                  {about.experience.map((x) => (
                    <li key={x.company}>
                      <p className="jobs__head">
                        <strong>{x.role}</strong>
                        <span>{x.company}</span>
                        <span className="jobs__dates">{x.dates}</span>
                      </p>
                      <p className="jobs__body">{x.points}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="about__block" data-reveal>
                <h3>What I work with</h3>
                <dl className="tools">
                  {about.tools.map((t) => (
                    <div key={t.group}>
                      <dt>{t.group}</dt>
                      <dd>{t.items}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Contact: the details on the left, the enquiry form on the right. */}
        <section
          className="contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact__inner">
            <div className="contact__text" data-reveal>
              <h2 id="contact-title">{contact.heading}</h2>
              <p className="lead">{contact.sentence}</p>
              <dl className="contact__details">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <CopyEmail />
                  </dd>
                </div>
                <div>
                  <dt>Based in</dt>
                  <dd>{contact.where}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd className="contact__status">
                    <span className="live-dot" aria-hidden="true" />
                    {hero.status}
                  </dd>
                </div>
              </dl>
              <p className="contact__social">
                <a
                  className="pill pill--outline"
                  href={author.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                  <Icon name="external" />
                </a>
                <a
                  className="pill pill--outline"
                  href={author.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                  <Icon name="external" />
                </a>
                <a
                  className="pill pill--outline"
                  href={author.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  Resume
                  <Icon name="download" />
                </a>
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="foot__top">
          <div className="foot__brand">
            <a className="signature signature--large" href="#main">
              Minhaj Khalil
            </a>
            <p>
              Full-stack engineer building websites, dashboards, APIs, mobile
              apps and AI agents.
            </p>
          </div>
          <nav className="foot__col" aria-label="Work">
            <h2>Work</h2>
            {projects.map((p) => (
              <a key={p.id} href={`#${p.id}`}>
                {p.name}
              </a>
            ))}
          </nav>
          <nav className="foot__col" aria-label="Connect">
            <h2>Connect</h2>
            <a href={`mailto:${author.email}`}>Email</a>
            <a href={author.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={author.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={author.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          </nav>
        </div>
        <div className="foot__bottom">
          <p>© 2026 Minhaj Khalil</p>
          <a className="foot__top-link" href="#main">
            Back to top
            <Icon name="arrowUp" />
          </a>
        </div>
      </footer>
    </>
  );
}
