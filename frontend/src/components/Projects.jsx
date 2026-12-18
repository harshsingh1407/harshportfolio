import React, { useState, useMemo } from 'react';
import { ExternalLink, Github, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const getHostname = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return url || 'project';
  }
};

const BrowserPreview = ({ project }) => {
  return (
    <div className="overflow-hidden border-b border-white/[0.07] bg-zinc-950">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-zinc-900/90 border-b border-white/[0.06]">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/80" />
        </div>
        <div className="truncate rounded-md bg-zinc-950/80 border border-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
          {getHostname(project.liveLink || project.githubLink)}
        </div>
        <span className="w-8 shrink-0" aria-hidden="true" />
      </div>

      <div
        className={`relative w-full overflow-hidden bg-zinc-900 ${
          project.hasBrowserChrome ? 'aspect-[2.26/1]' : 'aspect-[16/9]'
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            className={
              project.hasBrowserChrome
                ? 'absolute inset-x-0 bottom-0 w-full h-auto transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                : 'h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]'
            }
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-600">
            <ImageIcon size={28} />
          </div>
        )}
      </div>
    </div>
  );
};

const Projects = () => {
  const { projects } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = [...new Set(projects.map((p) => p.category).filter(Boolean))];
    return ['All', ...unique];
  }, [projects]);

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    projects.forEach((p) => {
      if (p.category) counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [projects]);

  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : 'All';

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const featuredProjects =
    activeCategory === 'All' ? filteredProjects.filter((p) => p.featured) : [];

  const gridProjects =
    activeCategory === 'All' ? filteredProjects.filter((p) => !p.featured) : filteredProjects;

  return (
    <section id="projects" className="section-divider py-20 sm:py-28 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
              04 / Projects
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Selected work.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400">
              Full-stack applications, React projects, and interactive web builds — all live and open source.
            </p>
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-zinc-900/60 p-1.5 self-start lg:self-auto">
              {categories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        active ? 'text-zinc-600' : 'text-zinc-500'
                      }`}
                    >
                      {categoryCounts[category] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#111113]/60 p-10 text-center text-sm text-zinc-500">
            No projects added yet.
          </div>
        ) : (
          <>
            {featuredProjects.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {featuredProjects.map((project) => (
                  <article
                    key={project._id || project.name}
                    className="group flex flex-col rounded-2xl border border-white/[0.1] bg-[#111113]/90 overflow-hidden transition-all duration-300 hover:border-cyan-400/40 animate-fade-in-up"
                  >
                    <BrowserPreview project={project} />

                    <div className="flex-1 p-6 sm:p-7 flex flex-col">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300 mb-2.5">
                          Featured · {project.category}
                        </span>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                          {project.name}
                        </h3>
                        {project.subtitle && (
                          <p className="text-xs font-medium text-zinc-400 mt-0.5">
                            {project.subtitle}
                          </p>
                        )}
                      </div>

                      {project.description && (
                        <p className="mt-4 text-sm leading-relaxed text-zinc-400 flex-1">
                          {project.description}
                        </p>
                      )}

                      {Array.isArray(project.tech) && project.tech.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-white/[0.08] bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center gap-3">
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                          >
                            <ExternalLink size={14} />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                          >
                            <Github size={14} />
                            <span>Source Code</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div
              key={activeCategory}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {gridProjects.map((project, idx) => (
                <article
                  key={project._id || project.name}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#111113]/80 overflow-hidden transition-all duration-300 hover:border-white/[0.18] animate-fade-in-up"
                >
                  <BrowserPreview project={project} />

                  <div className="flex-1 p-5 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">
                          {project.name}
                        </h3>
                        {project.subtitle && (
                          <p className="text-xs text-zinc-500 mt-0.5">{project.subtitle}</p>
                        )}
                      </div>
                      <span className="rounded-md border border-white/[0.07] bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-400 shrink-0">
                        {project.category}
                      </span>
                    </div>

                    {project.description && (
                      <p className="mt-3 text-[13px] leading-relaxed text-zinc-400 flex-1">
                        {project.description}
                      </p>
                    )}

                    {Array.isArray(project.tech) && project.tech.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/[0.06] bg-zinc-900/80 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                      {project.liveLink ? (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-100 transition-colors hover:text-cyan-300"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <span />
                      )}
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
                        >
                          <Github size={14} />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Projects;
