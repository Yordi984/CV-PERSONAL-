import React from "react";
import Reveal from "./Reveal";

const EXPERIENCES = [
  {
    period: "Febrero 2026 – Octubre 2026",
    role: "Auxiliar de Sistemas",
    company: "CG Desarrollos",
    summary:
      "Soporte técnico en sitio, resolución de fallas de red, impresoras, hardware y software, continuidad operativa de oficina y apoyo en la migración de datos de Excel hacia Odoo.",
  },
  {
    period: "Mayo 2026",
    role: "Desarrollador Frontend",
    company: "CG Desarrollos",
    summary:
      "Desarrollo y puesta en producción del sitio web oficial de catálogo de terrenos (cgdesarrollos.mx) con interfaz responsiva en React y Tailwind CSS.",
  },
  {
    period: "Abril 2026",
    role: "Desarrollador Frontend",
    company: "Rock Machine",
    summary:
      "Desarrollo y despliegue del sitio web responsivo (rockmachine.mx) optimizado para rendimiento y experiencia en móvil y escritorio.",
  },
];

const SKILLS = [
  "React",
  "Node.js",
  "Express",
  "NestJS",
  "Soporte y mantenimiento TI",
  "Gestión de activos",
  "Resolución de problemas",
  "Elaboración de reportes",
  "Trabajo en equipo",
];

export default function ExperienceAndContact() {
  return (
    <section
      id="trayectoria"
      className="section-deferred px-4 sm:px-8 md:px-12 lg:px-24 py-14 sm:py-20 border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Columna principal: Trayectoria y Educación con línea de tiempo */}
        <div className="lg:col-span-8 space-y-10">
          <Reveal y={12} duration={650} className="space-y-1 text-center sm:text-left">
            <span className="text-xs sm:text-sm uppercase tracking-widest text-sky-400 font-semibold">
              Trayectoria
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Experiencia &amp; Formación
            </h2>
          </Reveal>

          <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-[7px] sm:before:left-[9px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-sky-400/60 before:via-white/15 before:to-transparent">
            {EXPERIENCES.map((item, idx) => (
              <Reveal
                key={`${item.company}-${item.role}-${idx}`}
                delay={idx * 75}
                y={14}
                duration={650}
                className="relative group"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-6 sm:-left-8 top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#060A16] border-2 border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.55)] transition-transform duration-300 group-hover:scale-125"
                />
                <div className="rounded-xl p-4 sm:p-5 bg-white/[0.02] border border-white/10 group-hover:border-sky-400/30 transition-colors space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {item.role}{" "}
                      <span className="text-sky-400 font-semibold">
                        · {item.company}
                      </span>
                    </h3>
                    <span className="text-xs text-slate-400 shrink-0">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal
              delay={EXPERIENCES.length * 75}
              y={14}
              duration={650}
              className="relative group"
            >
              <span
                aria-hidden="true"
                className="absolute -left-6 sm:-left-8 top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#060A16] border-2 border-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.55)] transition-transform duration-300 group-hover:scale-125"
              />
              <div className="rounded-xl p-4 sm:p-5 bg-white/[0.02] border border-white/10 group-hover:border-indigo-400/30 transition-colors space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Ing. en Sistemas Computacionales{" "}
                    <span className="text-sky-400 font-semibold">
                      · Instituto Tecnológico de Cancún
                    </span>
                  </h3>
                  <span className="text-xs text-slate-400 shrink-0">
                    2021 – 2026
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Columna lateral: Habilidades y Contacto */}
        <aside className="lg:col-span-4 space-y-10 lg:border-l lg:border-white/10 lg:pl-10">
          <Reveal delay={80} y={14} duration={650} className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-sky-400 font-semibold">
              Habilidades
            </h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-xs font-medium rounded-full bg-white/5 text-slate-300 border border-white/10 hover:border-sky-400/35 hover:text-white transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal
            delay={150}
            y={14}
            duration={650}
            className="space-y-4 scroll-mt-24"
          >
            <div
              id="contacto"
              className="scroll-mt-24 rounded-2xl p-5 sm:p-6 bg-white/[0.025] border border-white/10 space-y-4"
            >
              <h3 className="text-xs uppercase tracking-widest text-sky-400 font-semibold">
                Contacto
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Disponible para vacantes y proyectos de desarrollo web y soporte
                TI.
              </p>
              <div className="flex flex-col items-stretch sm:items-start gap-3 text-sm">
                <a
                  href="mailto:yirdi84@gmail.com"
                  className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 -mx-3 rounded-xl text-sky-300 hover:text-sky-200 hover:bg-white/5 font-medium transition-colors break-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  yirdi84@gmail.com
                </a>

                <a
                  href="https://www.linkedin.com/in/yordi-ruiz-madrigal-634b6232b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] w-full sm:w-auto rounded-full bg-[#0967C2] hover:bg-[#0858a8] text-white text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                  >
                    <path
                      fill="currentColor"
                      d="M26.111,3H5.889c-1.595,0-2.889,1.293-2.889,2.889V26.111c0,1.595,1.293,2.889,2.889,2.889H26.111c1.595,0,2.889-1.293,2.889-2.889V5.889c0-1.595-1.293-2.889-2.889-2.889ZM10.861,25.389h-3.877V12.87h3.877v12.519Zm-1.957-14.158c-1.267,0-2.293-1.034-2.293-2.31s1.026-2.31,2.293-2.31,2.292,1.034,2.292,2.31-1.026,2.31-2.292,2.31Zm16.485,14.158h-3.858v-6.571c0-1.802-.685-2.809-2.111-2.809-1.551,0-2.362,1.048-2.362,2.809v6.571h-3.718V12.87h3.718v1.686s1.118-2.069,3.775-2.069,4.556,1.621,4.556,4.975v7.926Z"
                      fillRule="evenodd"
                    />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>
    </section>
  );
}
