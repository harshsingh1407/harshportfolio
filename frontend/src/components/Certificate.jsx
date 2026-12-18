import React, { useEffect, useState } from 'react';
import { Award, ExternalLink, Maximize2, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const Certificate = () => {
  const { certificates } = usePortfolio();
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certificate" className="section-divider py-20 sm:py-28 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div data-aos="fade-up" className="max-w-2xl mb-12 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
            05 / Certifications
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Verified credentials.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            Industry-recognized certifications backing my frontend and backend skills. Click any certificate to preview.
          </p>
        </div>

        {certificates.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#111113]/60 p-10 text-center text-sm text-zinc-500">
            No certifications added yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificates.map((cert, idx) => (
              <div
                key={cert._id || cert.cname}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#111113]/80 overflow-hidden transition-all duration-300 hover:border-white/[0.18]"
              >
                <button
                  type="button"
                  onClick={() => cert.image && setSelectedCert(cert)}
                  className="relative aspect-[4/3] w-full bg-white p-3 overflow-hidden cursor-pointer focus:outline-none"
                  aria-label={`Preview ${cert.cname} certificate`}
                >
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.cname}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-zinc-400">
                      <Award size={36} />
                    </div>
                  )}
                  {cert.image && (
                    <span className="absolute inset-0 flex items-center justify-center bg-zinc-950/0 transition-colors duration-300 group-hover:bg-zinc-950/35">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950/90 px-3.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
                        <Maximize2 size={13} />
                        <span>Preview</span>
                      </span>
                    </span>
                  )}
                </button>

                <div className="flex-1 p-5 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300">
                      <Award size={14} className="shrink-0" />
                      <span className="truncate">{cert.publisher}</span>
                    </span>
                    {cert.badge && (
                      <span className="rounded-md border border-white/[0.08] bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-400 shrink-0">
                        {cert.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-base font-semibold text-white leading-snug flex-1">
                    {cert.cname}
                  </h3>

                  {cert.viewLink && (
                    <div className="mt-4 pt-3.5 border-t border-white/[0.06]">
                      <a
                        href={cert.viewLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:text-cyan-300"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.cname}
        >
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          />
          <div className="relative z-10 w-full max-w-3xl rounded-2xl border border-white/15 bg-[#111113] p-4 sm:p-6 shadow-2xl animate-modal-in">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  {selectedCert.publisher}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                  {selectedCert.cname}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
            </div>

            <div className="overflow-hidden rounded-xl bg-white p-2 sm:p-3">
              <img
                src={selectedCert.image}
                alt={selectedCert.cname}
                className="max-h-[65vh] w-full object-contain mx-auto"
              />
            </div>

            <div className="mt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="rounded-full border border-white/15 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:text-white cursor-pointer"
              >
                Close
              </button>
              {selectedCert.viewLink && (
                <a
                  href={selectedCert.viewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  <span>Open Official Link</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificate;
