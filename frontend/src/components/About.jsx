import React from 'react';
import { ArrowUpRight, GraduationCap, Code2, Layers, Zap } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Code2,
    title: 'Clean Frontend Craft',
    desc: 'Responsive, accessible interfaces built with React, Next.js, and Tailwind CSS.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Foundations',
    desc: 'RESTful APIs, authentication, and database design using Node.js, Express, and MongoDB.',
  },
  {
    icon: Zap,
    title: 'Performance Focused',
    desc: 'Maintainable code, bug fixing, and smooth user experiences across devices.',
  },
];

const About = () => {
  return (
    <section id="about" className="section-divider py-20 sm:py-28 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div data-aos="fade-up" className="max-w-2xl mb-12 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
            01 / About
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Turning ideas into reliable web software.
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Main bio card */}
          <div
            data-aos="fade-up"
            className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#111113]/80 p-7 sm:p-9 flex flex-col justify-between transition-colors duration-300 hover:border-white/[0.14]"
          >
            <div className="space-y-4 text-[15px] sm:text-base text-zinc-400 leading-relaxed">
              <p>
                Hi, I&apos;m{' '}
                <span className="text-white font-semibold">Harsh Praveen Singh</span>, a
                Full-Stack Web Developer with a strong foundation in the{' '}
                <span className="text-zinc-200 font-medium">MERN stack</span> and{' '}
                <span className="text-zinc-200 font-medium">Next.js</span>. I focus on
                building clean, responsive, and user-centric digital products from UI to
                API.
              </p>
              <p>
                Through my internships and independent projects, I&apos;ve gained hands-on
                experience across frontend architecture, REST API integration, database
                management, authentication, and performance tuning — collaborating with
                teams using <span className="text-zinc-200 font-medium">Git &amp; GitHub</span>.
              </p>
              <p>
                I&apos;m constantly sharpening my engineering fundamentals and eager to
                contribute to meaningful products in fast-paced, quality-driven teams.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/harshsingh1407/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href="https://github.com/harshsingh1407"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-900 px-4 py-2 text-xs sm:text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Right column cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Education card */}
            <div
              data-aos="fade-up"
              data-aos-delay="80"
              className="rounded-2xl border border-white/[0.08] bg-[#111113]/80 p-6 sm:p-7 transition-colors duration-300 hover:border-white/[0.14]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                  <GraduationCap size={18} />
                </div>
                <span className="rounded-full border border-white/10 bg-zinc-900 px-3 py-1 font-mono text-[11px] text-zinc-400">
                  Jul 2023 – Present
                </span>
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                Education
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-white">
                Bachelor in Information Technology
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Ramanand Arya DAV College
              </p>
            </div>

            {/* Strengths list card */}
            <div
              data-aos="fade-up"
              data-aos-delay="140"
              className="flex-1 rounded-2xl border border-white/[0.08] bg-[#111113]/80 p-6 sm:p-7 transition-colors duration-300 hover:border-white/[0.14]"
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-4">
                What I Focus On
              </p>
              <div className="space-y-4">
                {HIGHLIGHTS.map((item) => {
                  const HighlightIcon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900 text-zinc-300">
                        <HighlightIcon size={15} />
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-100">{item.title}</h4>
                        <p className="mt-0.5 text-xs sm:text-[13px] leading-relaxed text-zinc-400">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
