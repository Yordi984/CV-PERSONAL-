import React, { useEffect, useState } from "react";

const FULL_ROLE = "Desarrollador Web Full-Stack Jr & Soporte TI";

const HIGHLIGHTS = [
  "React & Vite",
  "Node.js & NestJS",
  "PostgreSQL & TypeORM",
  "Soporte TI & Hardware",
];

export default function Banner() {
  const [typedCount, setTypedCount] = useState(() => {
    if (typeof window === "undefined") return FULL_ROLE.length;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? FULL_ROLE.length
      : 0;
  });

  useEffect(() => {
    if (typedCount >= FULL_ROLE.length) return;

    const timer = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev + 1 >= FULL_ROLE.length) {
          window.clearInterval(timer);
          return FULL_ROLE.length;
        }
        return prev + 1;
      });
    }, 38);

    return () => window.clearInterval(timer);
  }, [typedCount]);

  const isTyping = typedCount < FULL_ROLE.length;

  return (
    <section
      id="inicio"
      className="relative px-4 sm:px-8 md:px-12 lg:px-24 pt-10 pb-14 sm:py-16 lg:py-20 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-10 md:gap-14">
        <div className="relative inline-flex shrink-0">
          <div className="aura-dual rounded-full p-1 sm:p-1.5">
            <picture>
              <source srcSet="/yordi.webp" type="image/webp" />
              <img
                alt="Foto de perfil de Yordi Ruiz Madrigal"
                src="/YORDI.jpeg"
                width={288}
                height={288}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-44 sm:w-56 md:w-64 lg:w-72 aspect-square object-cover object-[50%_28%] rounded-full bg-[#060A16] block"
              />
            </picture>
          </div>
        </div>

        <div className="flex-1 min-w-0 text-center md:text-left space-y-4">
          <span className="inline-block text-xs sm:text-sm uppercase tracking-widest text-sky-400 font-semibold animate-hero-in">
            Ingeniería en Sistemas Computacionales · Cancún
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight animate-hero-in">
            Yordi Ruiz Madrigal
          </h1>

          {/* Reserva altura exacta para evitar layout shift (CLS = 0) en cualquier ancho */}
          <p className="relative text-base sm:text-lg lg:text-xl font-medium text-sky-300">
            <span className="sr-only">{FULL_ROLE}</span>
            <span aria-hidden="true" className="invisible select-none block">
              {FULL_ROLE}
            </span>
            <span aria-hidden="true" className="absolute inset-0">
              {FULL_ROLE.slice(0, typedCount)}
              {isTyping && (
                <span className="inline-block w-0.5 h-5 ml-1 bg-sky-400 animate-pulse align-middle" />
              )}
            </span>
          </p>

          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto md:mx-0 animate-hero-in-delay-1">
            Experiencia en desarrollo web y aplicaciones con React, Node.js,
            Express y NestJS, bases de datos y control de versiones con Git.
            Experiencia apoyando la generación, depuración y optimización de
            código mediante herramientas de Inteligencia Artificial, con enfoque
            resolutivo, aprendizaje autónomo y entrega de soluciones
            funcionales.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-1 animate-hero-in-delay-2">
            {HIGHLIGHTS.map((item) => (
              <span
                key={item}
                className="px-3 py-1 text-xs rounded-full bg-white/10 text-slate-200 border border-white/10"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-3 pt-2 animate-hero-in-delay-2">
            <a
              href="#proyectos"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-sky-500 hover:bg-sky-400 text-[#060A16] text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              Ver proyectos
              <svg
                aria-hidden="true"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-full bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Contactar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
