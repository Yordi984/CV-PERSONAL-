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
      className="relative md:min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-8 md:px-12 pt-10 pb-14 md:py-16 scroll-mt-16"
    >
      <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 sm:gap-10 lg:gap-14">
        {/* Foto centrada con aura dual */}
        <div className="relative flex items-center justify-center shrink-0 animate-hero-in">
          <div className="aura-profile">
            <picture className="relative z-10 block rounded-full overflow-hidden">
              <source srcSet="/yordi.webp" type="image/webp" />
              <img
                alt="Foto de perfil de Yordi Ruiz Madrigal"
                src="/YORDI.jpeg"
                width={288}
                height={288}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-40 sm:w-48 md:w-56 lg:w-64 aspect-square object-cover object-[50%_25%] rounded-full bg-[#060A16] block"
              />
            </picture>
          </div>
        </div>

        {/* Resumen, badges y botones */}
        <div className="w-full max-w-xl flex flex-col items-center md:items-start text-center md:text-left space-y-4">
          <span className="inline-block text-xs sm:text-sm uppercase tracking-widest text-sky-400 font-semibold animate-hero-in">
            Ingeniería en Sistemas Computacionales · Cancún
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight animate-hero-in">
            Yordi Ruiz Madrigal
          </h1>

          {/* Reserva altura exacta para evitar CLS */}
          <p className="relative w-full text-base sm:text-lg lg:text-xl font-medium text-sky-300 animate-hero-in-delay-1">
            <span className="sr-only">{FULL_ROLE}</span>
            <span aria-hidden="true" className="invisible select-none block">
              {FULL_ROLE}
            </span>
            <span aria-hidden="true" className="absolute inset-x-0 top-0 block">
              {FULL_ROLE.slice(0, typedCount)}
              {isTyping && (
                <span className="inline-block w-0.5 h-5 ml-1 bg-sky-400 animate-pulse align-middle" />
              )}
            </span>
          </p>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed animate-hero-in-delay-1">
            Experiencia en creación de aplicaciones web con React, Tailwind CSS,
            Node.js, Express y NestJS, bases de datos, APIs REST, Git y soporte
            técnico, con enfoque resolutivo, aprendizaje autónomo y orientación
            a entregar soluciones funcionales y bien estructuradas.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1 animate-hero-in-delay-2">
            {HIGHLIGHTS.map((item) => (
              <span
                key={item}
                className="px-3 py-1 text-xs rounded-full bg-white/10 text-slate-200 border border-white/10"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-3 pt-3 animate-hero-in-delay-2">
            <a
              href="#proyectos"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded-full bg-sky-500 hover:bg-sky-400 text-[#060A16] text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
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
              className="inline-flex items-center justify-center px-6 py-2.5 min-h-[44px] rounded-full bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Contactar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
