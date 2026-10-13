import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { profile } from '../data/profile.js';
import { CheckIcon, MailIcon } from './Icons.jsx';

async function copyEmail(email) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(email);
      return;
    } catch {
      // Try selection-based copying when clipboard access is unavailable.
    }
  }

  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = email;
  field.readOnly = true;
  field.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;';
  document.body.appendChild(field);

  try {
    field.focus({ preventScroll: true });
    field.select();
    field.setSelectionRange(0, email.length);
    if (!document.execCommand('copy')) {
      throw new Error('Email could not be copied');
    }
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

function EmailCopyButton({ variant = 'icon' }) {
  const [status, setStatus] = useState('');
  const resetTimer = useRef();

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleCopy = async () => {
    clearTimeout(resetTimer.current);
    setStatus('');

    try {
      await copyEmail(profile.email);
      setStatus('copied');
    } catch {
      setStatus('error');
    }

    resetTimer.current = setTimeout(() => setStatus(''), 3000);
  };

  const copied = status === 'copied';
  const className = variant === 'button'
    ? 'button button-primary'
    : variant === 'text' ? 'email-copy-text' : 'icon-link';

  return (
    <>
      <button
        className={className}
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        title={copied ? 'Copied!' : `Copy ${profile.email}`}
      >
        {variant !== 'text' && (copied ? <CheckIcon /> : <MailIcon />)}
        {variant === 'button' && (copied ? 'Copied!' : 'Copy Email')}
        {variant === 'text' && profile.email}
      </button>
      {createPortal(
        <span className={status ? 'email-copy-status' : 'sr-only'} role="status" aria-atomic="true">
          {copied ? 'Email copied!' : status === 'error' ? `Copy manually: ${profile.email}` : ''}
        </span>,
        document.body,
      )}
    </>
  );
}

export default EmailCopyButton;
