import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  MapPin,
  ArrowUp,
  Loader2,
} from 'lucide-react';
import { PROFILE } from '../data/resume';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  onBackToTop: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onBackToTop,
}) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [statusText, setStatusText] = useState('');

  const copyValue = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      window.location.href = field === 'email' ? `mailto:${text}` : `tel:${text}`;
    }
  };

  const handleDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setStatusText('');

    try {
      if (PROFILE.web3formsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: PROFILE.web3formsKey,
            name: senderName.trim(),
            email: senderEmail.trim(),
            subject: `Portfolio Message from ${senderName.trim() || 'Visitor'}`,
            message: message.trim(),
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Unable to send message right now.');
        }
        setStatus('sent');
        setStatusText(`Delivered instantly to ${PROFILE.email}!`);
      } else {
        const response = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: senderName.trim(),
              email: senderEmail.trim(),
              _replyto: senderEmail.trim(),
              message: message.trim(),
              _subject: `Portfolio Message from ${senderName.trim() || 'Visitor'}`,
              _template: 'table',
              _captcha: 'false',
            }),
          }
        );

        const data = await response.json();
        if (!response.ok || data.success === 'false' || data.success === false) {
          const msg = String(data.message || '');
          if (msg.toLowerCase().includes('activat')) {
            setStatus('sent');
            setStatusText(
              `One-time activation email sent to ${PROFILE.email} (check Spam/Promotions if not in Inbox) and click "Activate Form".`
            );
            return;
          }
          throw new Error(msg || 'Unable to send message right now.');
        }
        setStatus('sent');
        setStatusText(`Message sent to ${PROFILE.email}!`);
      }

      setSenderName('');
      setSenderEmail('');
      setMessage('');
      window.setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
      setStatusText(
        err instanceof Error
          ? err.message
          : 'Network error. Please email directly.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-0 lg:px-8"
    >
      <div className="mb-5 border-b border-slate-200 pb-3">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4272FF]">
          06 / Contact
        </span>
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:items-center">
        <div className="space-y-4 md:col-span-7">
          <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Let&apos;s build something{' '}
            <span className="text-gradient-brand">extraordinary.</span>
          </h2>

          <p className="max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
            Open to collaborating on Cloud Data Engineering (GCP), Machine
            Learning, Analytics, and Software Engineering roles.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton variant="primary" href={`mailto:${PROFILE.email}`}>
              <Mail className="h-4 w-4 shrink-0" />
              <span className="break-all">{PROFILE.email}</span>
            </MagneticButton>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => copyValue(PROFILE.email, 'email')}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-[#4272FF]"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#15803D]" />
                  <span className="text-[#15803D]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-500" />
                  <span>Copy Email</span>
                </>
              )}
            </motion.button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="light-card flex items-center justify-between rounded-xl p-3.5">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#D97706]" />
                <div>
                  <div className="font-mono text-[10px] uppercase text-slate-400">
                    Phone
                  </div>
                  <a
                    href={`tel:+91${PROFILE.phone}`}
                    className="text-xs font-bold text-slate-900 hover:text-[#4272FF] sm:text-sm"
                  >
                    {PROFILE.phoneFormatted}
                  </a>
                </div>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => copyValue(PROFILE.phone, 'phone')}
                aria-label="Copy phone number"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:text-slate-900"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-[#15803D]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </motion.button>
            </div>

            <div className="light-card flex items-center gap-3 rounded-xl p-3.5">
              <MapPin className="h-4 w-4 text-[#FF7E42]" />
              <div>
                <div className="font-mono text-[10px] uppercase text-slate-400">
                  Location
                </div>
                <div className="text-xs font-bold text-slate-900 sm:text-sm">
                  {PROFILE.location}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <MagneticButton
              variant="secondary"
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="!px-4 !py-2 !text-xs"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
            <MagneticButton
              variant="amber"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="!px-4 !py-2 !text-xs"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>

        <form
          onSubmit={handleDispatch}
          className="light-card rounded-2xl p-5 sm:p-6 md:col-span-5 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-slate-950">
              Send a Message
            </h3>
            <span className="rounded-full bg-[#42EAFF]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-800">
              Direct to Inbox
            </span>
          </div>

          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold text-slate-700"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              disabled={status === 'sending'}
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Your name"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#4272FF] focus:bg-white focus:outline-none disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold text-slate-700"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              disabled={status === 'sending'}
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#4272FF] focus:bg-white focus:outline-none disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="contact-msg"
              className="block text-xs font-semibold text-slate-700"
            >
              Message
            </label>
            <textarea
              id="contact-msg"
              rows={3}
              required
              disabled={status === 'sending'}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the role or project..."
              className="mt-1 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#4272FF] focus:bg-white focus:outline-none disabled:opacity-60"
            />
          </div>

          <MagneticButton
            variant="primary"
            type="submit"
            className={`w-full ${status === 'sending' ? 'opacity-75 pointer-events-none' : ''}`}
          >
            {status === 'sending' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </>
            )}
          </MagneticButton>

          {status === 'sent' && (
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-50 px-3 py-2 text-center text-xs font-semibold text-emerald-800">
              {statusText}
            </div>
          )}

          {status === 'error' && (
            <div className="rounded-xl border border-[#FF7E42]/45 bg-[#FF7E42]/10 px-3 py-2 text-center text-xs font-medium text-[#C2410C]">
              {statusText}{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="underline font-bold"
              >
                Email directly
              </a>
            </div>
          )}
        </form>
      </div>

      <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-4 pb-6 md:pb-0 sm:flex-row">
        <div className="text-xs text-slate-500">
          © 2026 {PROFILE.name} · Hyderabad, Telangana
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onBackToTop}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-[#4272FF] hover:text-[#4272FF]"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </motion.button>
      </div>
    </section>
  );
};
