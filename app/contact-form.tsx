'use client';

import { useState } from 'react';

// Client-component contact/waitlist form POSTing directly to PlugForms.
// The hidden `_ts` (submit timestamp) and `_hp` (honeypot) fields enable
// PlugForms' built-in spam filtering: submissions that fill the honeypot
// or arrive in under 1.5 seconds are rejected server-side.
export default function ContactForm() {
  const [status, setStatus] = useState('');

  return (
    <form
      id="contact-form"
      method="POST"
      action="https://plugforms.com/f/SITE_ID_HERE"
      onSubmit={() => {
        setStatus('Sending…');
        // PlugForms handles delivery: email alert + hosted Lead Inbox.
        // It redirects the browser back after accepting the lead.
      }}
    >
      <input type="hidden" name="_ts" value={String(Date.now())} />
      <input type="hidden" name="_hp" value="" />
      <label>
        Name <input name="name" required placeholder="Your name" />
      </label>
      <label>
        Email <input name="email" type="email" required placeholder="you@company.com" />
      </label>
      <label>
        Phone <input name="phone" type="tel" placeholder="Optional" />
      </label>
      <label>
        How can we help?{' '}
        <textarea name="message" placeholder="What would you automate?" />
      </label>
      <input type="hidden" name="find_us" value="nextjs starter" />
      <button type="submit">Send message</button>
      <p id="form-status" role="status">{status}</p>
      <style jsx>{`
        form {
          max-width: 28rem;
          margin: 2rem auto 0;
          text-align: left;
          display: grid;
          gap: 0.75rem;
        }
        label {
          display: grid;
          gap: 0.25rem;
          font-size: 0.875rem;
        }
        input,
        textarea {
          padding: 0.6rem 0.75rem;
          border-radius: 0.5rem;
          border: 1px solid #cbd5e1;
          font: inherit;
        }
        button {
          padding: 0.75rem;
          border: 0;
          border-radius: 0.5rem;
          background: #fff;
          color: #1e1b4b;
          font-weight: 600;
          cursor: pointer;
        }
      `}</style>
    </form>
  );
}
