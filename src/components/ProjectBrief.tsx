'use client';

import { author, briefNeeds } from '@/lib/content';

import { useEffect, useMemo, useState } from 'react';

type NeedId = (typeof briefNeeds)[number]['id'];

const SUFFIX = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// A reference like MK-261130-K7Q2, the same shape as the one the Ironamber enquiry form issues.
function makeReference() {
  const d = new Date();
  const ymd = [d.getFullYear() % 100, d.getMonth() + 1, d.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('');
  let s = '';
  for (let i = 0; i < 4; i++)
    s += SUFFIX[Math.floor(Math.random() * SUFFIX.length)];
  return `MK-${ymd}-${s}`;
}

function mailto(reference: string, needs: NeedId[], note: string) {
  const picked = briefNeeds
    .filter((n) => needs.includes(n.id))
    .map((n) => `- ${n.label}`);
  const subject = `Project brief ${reference}`;
  const body = [
    `Hi Minhaj,`,
    ``,
    `What we need built:`,
    ...(picked.length ? picked : ['- Not sure yet']),
    ``,
    `About the business:`,
    note.trim() || '(a line or two about what you do)',
    ``,
    `Reference: ${reference}`,
  ].join('\n');
  return `mailto:${author.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export default function ProjectBrief() {
  const [needs, setNeeds] = useState<NeedId[]>(['dashboard']);
  const [note, setNote] = useState('');
  const [reference, setReference] = useState('MK-······-····');

  useEffect(() => setReference(makeReference()), []);

  const shown = briefNeeds.filter((n) => needs.includes(n.id));
  const latest = briefNeeds.find((n) => n.id === needs[needs.length - 1]);
  const href = useMemo(
    () => mailto(reference, needs, note),
    [reference, needs, note]
  );

  const toggle = (id: NeedId) =>
    setNeeds((cur) =>
      cur.includes(id) ? cur.filter((n) => n !== id) : [...cur, id]
    );

  return (
    <div className="brief" data-ui>
      <div className="brief__head">
        <p className="brief__title" id="brief-title">
          New project brief
        </p>
        <p className="brief__ref" aria-live="polite">
          {reference}
        </p>
      </div>

      <fieldset className="brief__needs">
        <legend>What do you need built?</legend>
        <div className="brief__chips">
          {briefNeeds.map((n) => (
            <button
              key={n.id}
              type="button"
              className="chip"
              aria-pressed={needs.includes(n.id)}
              onClick={() => toggle(n.id)}
            >
              {n.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="brief__readout" aria-live="polite">
        {shown.length === 0 ? (
          <p className="brief__empty">
            Pick one or more, or just write to me below.
          </p>
        ) : (
          <>
            <table className="brief__table">
              <caption className="sr-only">Usual stack for each part</caption>
              <tbody>
                {shown.map((n) => (
                  <tr key={n.id}>
                    <th scope="row">{n.label}</th>
                    <td>{n.stack}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {latest && (
              <p className="brief__shipped">
                <span>Closest I’ve shipped</span> {latest.shipped}
              </p>
            )}
          </>
        )}
      </div>

      <label className="brief__note">
        <span>About your business, in a line</span>
        <textarea
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="We’re a roofing company tracking jobs in spreadsheets"
        />
      </label>

      <a className="btn" href={href}>
        Email this brief
      </a>
    </div>
  );
}
