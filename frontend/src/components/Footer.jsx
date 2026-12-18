import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.07] bg-[#09090b]/90 py-10 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left */}
          <div className="text-center md:text-left">
            <p className="font-display text-sm font-semibold text-white">
              Harsh Praveen Singh
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">
              Full-Stack Developer · MERN Stack &amp; Next.js
            </p>
          </div>

          

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/harshsingh1407"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
            >
              <Github size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/harshsingh1407/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
            >
              <Linkedin size={14} />
            </a>
            <a
              href="mailto:harshsingh95941@gmail.com"
              aria-label="Email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
            >
              <Mail size={14} />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/70 text-zinc-400 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.05] text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Harsh Praveen Singh. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
