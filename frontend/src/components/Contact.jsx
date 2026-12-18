import React, { useState } from 'react';
import {
  Send,
  Mail,
  Linkedin,
  Github,
  Copy,
  Check,
  ArrowUpRight,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const EMAIL = 'harshsingh95941@gmail.com';

const Contact = () => {
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input');
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'loading', message: 'Sending your message...' });
    const formData = new FormData(event.target);
    formData.append('access_key', '9315f336-b372-48a5-8223-bce27639ce17');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! I will get back to you soon.',
        });
        event.target.reset();
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'Submission failed. Please try again.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error occurred. Please try again later.',
      });
    }
  };

  return (
    <section id="contact" className="section-divider py-20 sm:py-28 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div data-aos="fade-up" className="max-w-2xl mb-12 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
            06 / Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s build something together.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            I&apos;m open to full-time roles, internships, and collaborative web projects. Drop a message or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Direct contact column */}
          <div data-aos="fade-up" className="lg:col-span-5 flex flex-col gap-4">
            {/* Email card */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#111113]/80 p-6 transition-colors hover:border-white/[0.15]">
              <div className="flex items-center justify-between mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                  <Mail size={18} />
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                Email
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-white break-all transition-colors hover:text-cyan-300"
              >
                {EMAIL}
              </a>
            </div>

            {/* Social links */}
            <a
              href="https://www.linkedin.com/in/harshsingh1407/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#111113]/80 p-5 transition-all duration-200 hover:border-white/[0.18]"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-zinc-900 text-zinc-300 transition-colors group-hover:text-cyan-300">
                  <Linkedin size={18} />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">LinkedIn</p>
                  <p className="text-xs text-zinc-500">in/harshsingh1407</p>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-zinc-500 transition-all duration-200 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href="https://github.com/harshsingh1407"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#111113]/80 p-5 transition-all duration-200 hover:border-white/[0.18]"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-zinc-900 text-zinc-300 transition-colors group-hover:text-white">
                  <Github size={18} />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">GitHub</p>
                  <p className="text-xs text-zinc-500">@harshsingh1407</p>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-zinc-500 transition-all duration-200 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Form column */}
          <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#111113]/80 p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-white mb-1">
                Send a message
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 mb-6">
                Fill out the form below and I&apos;ll reply as quickly as possible.
              </p>

              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-400 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Your name"
                      required
                      className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-400 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                      className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-400 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Tell me about the opportunity or project..."
                    required
                    className="w-full resize-none rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:bg-zinc-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {status.type === 'success' && (
                  <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                    <CheckCircle2 size={17} className="shrink-0" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === 'error' && (
                  <div className="flex items-center gap-2.5 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    <AlertCircle size={17} className="shrink-0" />
                    <span>{status.message}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
