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
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="px-6 sm:px-12 lg:px-24 py-16 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Columna principal: Trayectoria y Educación */}
        <div className="lg:col-span-8 space-y-10">
          <Reveal y={6} duration={800} className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-sky-400 font-semibold">
              Trayectoria
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Experiencia & Formación
            </h2>
          </Reveal>

          <div className="divide-y divide-white/10">
            {EXPERIENCES.map((item, idx) => (
              <Reveal
                key={`${item.company}-${item.role}-${idx}`}
                delay={idx * 70}
                y={8}
                duration={850}
                className="py-6 first:pt-0 space-y-2"
              >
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
              </Reveal>
            ))}

            <Reveal
              delay={EXPERIENCES.length * 70}
              y={8}
              duration={850}
              className="py-6 last:pb-0 space-y-1"
            >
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
            </Reveal>
          </div>
        </div>

        {/* Columna lateral: Habilidades y Contacto */}
        <div className="lg:col-span-4 space-y-10 lg:border-l lg:border-white/10 lg:pl-10">
          <Reveal delay={100} y={8} duration={850} className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-sky-400 font-semibold">
              Habilidades
            </h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-slate-300 border border-white/10"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={180} y={8} duration={850} className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-sky-400 font-semibold">
              Contacto
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Disponible para vacantes y proyectos de desarrollo web y soporte
              TI.
            </p>
            <div className="flex flex-col items-start gap-3 text-sm">
              <a
                href="mailto:yirdi84@gmail.com"
                className="text-sky-300 hover:text-sky-200 font-medium transition-colors"
              >
                yirdi84@gmail.com
              </a>

              <a
                href="https://www.linkedin.com/in/yordi-ruiz-madrigal-634b6232b"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0967C2] hover:bg-[#0858a8] text-white text-xs font-semibold transition-colors"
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
