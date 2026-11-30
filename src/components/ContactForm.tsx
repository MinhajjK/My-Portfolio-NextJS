'use client';

import { author, briefNeeds } from '@/lib/content';

import Icon from '@/components/Icon';

import { useState } from 'react';

type Status =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'sent'; reference: string; confirmed: boolean }
  | { state: 'error'; message: string };

// The project enquiry form: posts to /api/contact, which emails it to Minhaj.
export default function ContactForm() {
  const [needs, setNeeds] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  const toggle = (label: string) =>
    setNeeds((cur) =>
      cur.includes(label) ? cur.filter((n) => n !== label) : [...cur, label]
    );

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus({ state: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          company: data.get('company'),
          message: data.get('message'),
          _gotcha: data.get('_gotcha'),
          needs,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setStatus({
          state: 'error',
          message:
            json.error ||
            `Your message didn't send. Please email me at ${author.email}.`,
        });
        return;
      }
      form.reset();
      setNeeds([]);
      setStatus({
        state: 'sent',
        reference: json.reference,
        confirmed: Boolean(json.confirmed),
      });
    } catch {
      setStatus({
        state: 'error',
        message: `You seem to be offline. Please email me at ${author.email}.`,
      });
    }
  }

  if (status.state === 'sent') {
    return (
      <div className="form form--sent" role="status">
        <span className="form__check" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5 10 17.5 19 7"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3>Thanks, it&rsquo;s on its way</h3>
        <p>
          {status.confirmed
            ? 'Your enquiry reached me, and a confirmation is on its way to your inbox. I’ll reply to the email address you gave.'
            : 'Your enquiry reached me. I’ll reply to the email address you gave.'}
        </p>
        <p className="form__ref">Reference {status.reference}</p>
        <button
          type="button"
          className="pill pill--dark"
          onClick={() => setStatus({ state: 'idle' })}
        >
          Send another
        </button>
      </div>
    );
  }

  const sending = status.state === 'sending';

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="form__row">
        <label className="field">
          <span>Your name</span>
          <input name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
          />
        </label>
      </div>
      <label className="field">
        <span>
          Company <em>(optional)</em>
        </span>
        <input name="company" maxLength={160} autoComplete="organization" />
      </label>

      <fieldset className="field">
        <legend>What do you need built?</legend>
        <div className="chips">
          {briefNeeds.map((n) => (
            <button
              key={n.id}
              type="button"
              className="chip"
              aria-pressed={needs.includes(n.label)}
              onClick={() => toggle(n.label)}
            >
              {n.label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>About the project</span>
        <textarea
          name="message"
          required
          rows={4}
          maxLength={5000}
          placeholder="What your business does, what you need, and roughly when"
        />
      </label>

      {/* Only bots fill this in. */}
      <label className="form__trap" aria-hidden="true">
        Leave this empty
        <input name="_gotcha" tabIndex={-1} autoComplete="off" />
      </label>

      {status.state === 'error' && (
        <p className="form__error" role="alert">
          {status.message}
        </p>
      )}

      <button className="btn form__submit" type="submit" disabled={sending}>
        {sending ? 'Sending…' : 'Send enquiry'}
        {!sending && <Icon name="arrowRight" />}
      </button>
    </form>
  );
}
