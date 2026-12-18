import React from "react";

const ParticlesBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#09090b]"
    >
      {/* Subtle architectural dot grid faded softly around edges */}
      <div
        className="absolute inset-0 bg-dot-grid opacity-55"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 100%)",
        }}
      />

      {/* Restrained top spotlight */}
      <div className="absolute -top-40 left-1/2 h-[560px] w-[1000px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/[0.08] via-sky-500/[0.05] to-indigo-500/[0.09] blur-[120px]" />

      {/* Faint secondary depth glow on lower right */}
      <div className="absolute top-[45%] -right-48 h-[520px] w-[520px] rounded-full bg-indigo-500/[0.05] blur-[130px]" />

      {/* Faint accent glow near bottom */}
      <div className="absolute bottom-[-180px] -left-40 h-[440px] w-[440px] rounded-full bg-teal-500/[0.05] blur-[120px]" />
    </div>
  );
};

export default ParticlesBackground;
