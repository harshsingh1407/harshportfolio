import React, { useMemo } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { getSkillIcon } from '../lib/skillIcons';

const GROUP_META = [
  {
    title: 'Frontend Engineering',
    subtitle: 'Interfaces, styling & client-side architecture',
  },
  {
    title: 'Backend & Databases',
    subtitle: 'REST APIs, server logic & data persistence',
  },
  {
    title: 'Tools & Workflow',
    subtitle: 'Version control, testing & developer tooling',
  },
];

const Skills = () => {
  const { skills } = usePortfolio();

  const grouped = useMemo(() => {
    return GROUP_META.map((group) => ({
      ...group,
      items: skills.filter((s) => s.category === group.title),
    }));
  }, [skills]);

  return (
    <section id="skills" className="section-divider py-20 sm:py-28 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div data-aos="fade-up" className="max-w-2xl mb-12 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
            03 / Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Technical stack &amp; tooling.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            The core technologies I use to design, build, and ship production web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {grouped.map((group, groupIdx) => (
            <div
              key={group.title}
              data-aos="fade-up"
              data-aos-delay={groupIdx * 80}
              className="rounded-2xl border border-white/[0.08] bg-[#111113]/80 p-6 sm:p-7 flex flex-col transition-colors duration-300 hover:border-white/[0.15]"
            >
              <div className="mb-6">
                <h3 className="font-display text-lg font-semibold text-white">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] text-zinc-500">
                  {group.subtitle}
                </p>
              </div>

              {group.items.length === 0 ? (
                <p className="text-xs text-zinc-500">No skills added in this category yet.</p>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => {
                    const SkillIcon = getSkillIcon(skill.iconKey);
                    return (
                      <div
                        key={skill._id || skill.name}
                        className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-zinc-900/70 px-3.5 py-2 text-sm font-medium text-zinc-300 transition-all duration-200 hover:border-white/20 hover:bg-zinc-800/80 hover:text-white"
                      >
                        <SkillIcon
                          size={16}
                          style={{ color: skill.color || '#38BDF8' }}
                          className="shrink-0 opacity-90 transition-transform duration-200 group-hover:scale-110"
                        />
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
