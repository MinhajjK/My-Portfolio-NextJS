'use client';

import { author } from '@/lib/content';

import Icon from '@/components/Icon';

import { useState } from 'react';

// The email address as a link, with a button that copies it.
export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(author.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${author.email}`;
    }
  };

  return (
    <span className="copy-email">
      <a href={`mailto:${author.email}`}>{author.email}</a>
      <button
        type="button"
        className="copy-email__btn"
        onClick={copy}
        aria-label={copied ? 'Email address copied' : 'Copy email address'}
      >
        <Icon name={copied ? 'check' : 'copy'} />
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </span>
  );
}
