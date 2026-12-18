import React from 'react';
import { Calendar, Building2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const Experience = () => {
  const { experiences } = usePortfolio();

  return (
    <section id="experience" className="section-divider py-20 sm:py-28 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div data-aos="fade-up" className="max-w-2xl mb-12 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
            02 / Experience
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Where I&apos;ve been building.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            Hands-on industry experience shipping frontend interfaces and full-stack features.
          </p>
        </div>

        {experiences.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#111113]/60 p-10 text-center text-sm text-zinc-500">
            No experience entries added yet.
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-8">
            <div
              aria-hidden="true"
              className="absolute left-[8px] -translate-x-1/2 top-3 bottom-3 w-px bg-gradient-to-b from-cyan-400/50 via-white/15 to-transparent"
            />

            <div className="space-y-6">
              {experiences.map((exp, idx) => (
                <div
                  key={exp._id || `${exp.company}-${exp.role}-${idx}`}
                  data-aos="fade-up"
                  data-aos-delay={idx * 90}
                  className="relative group"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[16px] sm:-left-[24px] -translate-x-1/2 top-7 flex h-4 w-4 items-center justify-center rounded-full bg-[#09090b] ring-2 ring-white/15 transition-colors group-hover:ring-cyan-400/60"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        exp.active ? 'bg-emerald-400' : 'bg-zinc-500'
                      }`}
                    />
                  </span>

                  <div className="rounded-2xl border border-white/[0.08] bg-[#111113]/80 p-6 sm:p-8 transition-all duration-300 hover:border-white/[0.16]">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl font-semibold text-white">
                            {exp.role}
                          </h3>
                          {exp.active && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              Current
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400">
                          <span className="inline-flex items-center gap-1.5 font-medium text-cyan-300">
                            <Building2 size={14} />
                            {exp.company}
                          </span>
                          {exp.type && (
                            <>
                              <span className="text-zinc-600">•</span>
                              <span>{exp.type}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-white/10 bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-300 shrink-0">
                        <Calendar size={12} className="text-zinc-400" />
                        {exp.period}
                      </div>
                    </div>

                    {Array.isArray(exp.points) && exp.points.length > 0 && (
                      <ul className="mt-5 space-y-2.5">
                        {exp.points.map((pt, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-zinc-400"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {Array.isArray(exp.tags) && exp.tags.length > 0 && (
                      <div className="mt-5 pt-5 border-t border-white/[0.06] flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.08] bg-zinc-900/90 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
