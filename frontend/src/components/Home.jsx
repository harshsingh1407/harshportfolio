import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Briefcase } from 'lucide-react';
import profileImage from '../assets/profile_pic.png';
import { usePortfolio } from '../context/PortfolioContext';

const Home = () => {
  const { projects, experiences, certificates, resumeUrl, resumeName } = usePortfolio();

  const currentExp = experiences.find((e) => e.active) || experiences[0];
  const metrics = [
    { value: `${projects.length}+`, label: 'Deployed Projects' },
    { value: `${experiences.length}`, label: 'Engineering Roles' },
    { value: `${certificates.length}`, label: 'Verified Certifications' },
    { value: 'B.Sc. IT', label: '2023 – Present' },
  ];
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-6"
    >
      <div className="max-w-6xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 text-center lg:text-left animate-fade-in-up">
            {/* Availability pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>Available for Full-Stack Opportunities</span>
            </div>

            {/* Display heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
              Harsh Singh
              <span className="block mt-1.5 bg-gradient-to-r from-zinc-100 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                Full-Stack Developer.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              I engineer clean, scalable, and responsive web applications using{' '}
              <span className="text-zinc-200 font-medium">React</span>,{' '}
              <span className="text-zinc-200 font-medium">Next.js</span>,{' '}
              <span className="text-zinc-200 font-medium">Node.js</span>,{' '}
              <span className="text-zinc-200 font-medium">Express</span>, and{' '}
              <span className="text-zinc-200 font-medium">MongoDB</span> — focused on
              thoughtful UI craftsmanship and reliable performance.
            </p>

            {/* Primary actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={scrollToProjects}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:bg-zinc-200 cursor-pointer"
              >
                <span>View Selected Work</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>

              {resumeUrl && (
                <a
                  href={resumeUrl}
                  download={resumeName}
                  target={resumeUrl.startsWith('http') ? '_blank' : undefined}
                  rel={resumeUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-zinc-900/70 px-6 py-3 text-sm font-medium text-zinc-100 transition-all duration-200 hover:border-white/30 hover:bg-zinc-800/80"
                >
                  <Download size={16} />
                  <span>Download Resume</span>
                </a>
              )}
            </div>

            {/* Social row */}
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4">
              <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                Connect
              </span>
              <span className="hidden sm:inline-block h-px w-8 bg-white/10" />
              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com/harshsingh1407"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-zinc-900/60 text-zinc-400 transition-all duration-200 hover:border-white/25 hover:text-white"
                >
                  <Github size={16} />
                </a>
                <a
                  href="https://www.linkedin.com/in/harshsingh1407/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-zinc-900/60 text-zinc-400 transition-all duration-200 hover:border-white/25 hover:text-white"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="mailto:harshsingh95941@gmail.com"
                  aria-label="Email Harsh Singh"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-zinc-900/60 text-zinc-400 transition-all duration-200 hover:border-white/25 hover:text-white"
                >
                  <Mail size={16} />
                </a>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 text-xs text-zinc-500 ml-2">
                <MapPin size={13} className="text-zinc-500" />
                India
              </span>
            </div>
          </div>

          {/* Right column — Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Soft matching aura behind portrait */}
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-cyan-500/20 via-sky-500/10 to-indigo-500/25 blur-2xl opacity-75" />

              {/* Outer precision ring */}
              <div className="relative rounded-full p-2 border border-white/10 bg-zinc-950/70 backdrop-blur-sm shadow-2xl">
                <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-full overflow-hidden bg-white ring-1 ring-white/15">
                  <img
                    src={profileImage}
                    alt="Harsh Praveen Singh"
                    className="h-full w-full object-cover object-top scale-[1.04] transition-transform duration-500 hover:scale-[1.07]"
                  />
                </div>
              </div>

              {/* Subtle floating role pill */}
              {currentExp && (
                <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-3 -left-6 rounded-2xl border border-white/10 bg-[#111113]/95 backdrop-blur-md px-3.5 py-2.5 shadow-xl">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">
                    <Briefcase size={15} />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                      Current Role
                    </p>
                    <p className="text-xs font-semibold text-zinc-100">
                      {currentExp.role.replace(/\s*\(.*?\)\s*/g, '')} @ {currentExp.company}
                    </p>
                  </div>
                </div>
              )}

              {/* Subtle floating stack pill */}
              <div className="hidden sm:flex items-center gap-2 absolute top-6 -right-5 rounded-full border border-white/10 bg-[#111113]/95 backdrop-blur-md px-3.5 py-1.5 shadow-xl">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                <span className="font-mono text-[11px] font-medium text-zinc-200">
                  MERN · Next.js
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom hairline metrics strip */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-white/[0.07] grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {metrics.map((item) => (
            <div key={item.label} className="text-center lg:text-left">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {item.value}
              </p>
              <p className="mt-1 font-mono text-[11px] sm:text-xs uppercase tracking-wider text-zinc-500">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
