import React from "react";
import ProjectCard from "./ProjectCard";

const PROJECTS = [
  {
    id: "cg-desarrollos",
    title: "CG Desarrollos",
    role: "Desarrollador Frontend · Mayo 2026",
    description:
      "Desarrollo y puesta en producción del sitio web oficial de catálogo de terrenos con interfaz responsiva en React y Tailwind CSS para móvil y escritorio.",
    image: "/cg.png",
    tags: ["React", "Tailwind CSS", "Catálogo de Terrenos", "Producción"],
    url: "https://cgdesarrollos.mx/",
    status: "En línea",
  },
  {
    id: "rock-machine",
    title: "Rock Machine",
    role: "Desarrollador Frontend · Abril 2026",
    description:
      "Sitio web responsivo desarrollado y desplegado optimizando el rendimiento y la experiencia de usuario tanto en dispositivos móviles como en escritorio.",
    image: "/rock.png",
    tags: ["Frontend", "Responsive Design", "Optimización UI", "Web"],
    url: "https://rockmachine.mx/",
    status: "En línea",
  },
  {
    id: "tienda-online",
    title: "Tienda en Línea ",
    role: "Proyecto Personal",
    description:
      "Tienda en línea sencilla orientada a ventas locales, estructurada para mostrar productos con claridad y facilitar el proceso de compra; próxima a publicarse.",
    image: "/tienda.png",
    tags: ["React", "Ventas Locales", "E-Commerce"],
    url: "",
    status: "desarrollando",
  },
];

export default function Projects() {
  return (
    <section
      id="proyectos"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="px-6 sm:px-12 lg:px-24 py-16"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-block text-xs sm:text-sm uppercase tracking-widest text-sky-400 font-semibold">
            Portafolio
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Proyectos Destacados
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            Sitios desplegados en producción y proyectos personales enfocados en
            usabilidad, rendimiento y soluciones prácticas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
