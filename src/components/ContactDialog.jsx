import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';

const emailAddress = 'know-i@svce.ac.in';
const gmailComposeUrl = new URL('https://mail.google.com/mail/');
gmailComposeUrl.searchParams.set('view', 'cm');
gmailComposeUrl.searchParams.set('fs', '1');
gmailComposeUrl.searchParams.set('to', emailAddress);
gmailComposeUrl.searchParams.set('su', 'Message for the KNOW-I Club');

const ContactDialog = ({ onClose }) => {
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Copy is unavailable here. Select the email address above to copy it.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 px-5 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-dialog-title"
        className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#10100e] p-7 shadow-2xl sm:p-9"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-white/60 transition hover:border-accentBlue/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accentBlue">
          Get in touch
        </p>
        <h2 id="contact-dialog-title" className="text-2xl font-bold font-display text-white sm:text-3xl">
          Connect with KNOW-I
        </h2>
        <p className="mt-3 text-white/65">
          Send us a message about research, projects, workshops, or collaborations.
        </p>
        <a
          href={`mailto:${emailAddress}`}
          className="mt-6 block break-all rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-lg font-semibold text-accentBlue underline-offset-4 hover:underline"
        >
          {emailAddress}
        </a>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full bg-accentBlue px-5 py-3 text-sm font-bold text-[#080808] transition hover:bg-[#ffda74]"
          >
            {copyStatus === 'Email address copied.' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            Copy email
          </button>
          <a
            href={gmailComposeUrl.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-accentBlue/40 hover:text-white"
          >
            Compose in Gmail <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${emailAddress}?subject=Message%20for%20the%20KNOW-I%20Club`}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white/60 transition hover:border-accentBlue/40 hover:text-white"
          >
            Try device email app
          </a>
        </div>
        <p aria-live="polite" className="mt-3 min-h-5 text-sm text-white/60">
          {copyStatus}
        </p>
      </section>
    </div>
  );
};

export default ContactDialog;
