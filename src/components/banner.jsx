import React, { useEffect, useState } from "react";

export default function Banner() {
  const fullText = "Desarrollador Web Full-Stack & Soporte TI";
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    setTypedText("");
    setIsTyping(true);
    let index = 0;

    const interval = setInterval(() => {
      index += 1;
      setTypedText(fullText.slice(0, index));
      if (index >= fullText.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 45); // velocidad en ms por letra

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="px-6 sm:px-12 lg:px-24 py-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 md:gap-14">
        <div
          className={`avatar shrink-0 transition-all duration-700 ${
            visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="aura aura-dual rounded-full p-1.5 sm:p-2">
            <img
              alt="Avatar de perfil de Yordi"
              src="/YORDI.jpeg"
              className="w-56 sm:w-64 lg:w-72 aspect-square object-cover rounded-full bg-[#060A16]"
            />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left space-y-4">
          <span className="inline-block text-xs sm:text-sm uppercase tracking-widest text-sky-400 font-semibold">
            Ingeniería en Sistemas Computacionales · Cancún
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Yordi Ruiz Madrigal
          </h1>

          <p className="text-lg sm:text-xl font-medium text-sky-300 min-h-[1.75rem]">
            {typedText}
            {isTyping && (
              <span className="inline-block w-0.5 h-5 ml-1 bg-sky-400 animate-pulse align-middle" />
            )}
          </p>

          <p
            className={`text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            Experiencia en desarrollo web y aplicaciones con React, Node.js,
            Express y NestJS, bases de datos y control de versiones con Git.
            Experiencia apoyando la generación, depuración y optimización de
            código mediante herramientas de Inteligencia Artificial, con enfoque
            resolutivo, aprendizaje autónomo y entrega de soluciones
            funcionales.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-2.5 pt-2">
            <span className="px-3 py-1 text-xs rounded-full bg-white/10 text-slate-200 border border-white/10">
              React & Vite
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-white/10 text-slate-200 border border-white/10">
              Node.js & NestJS
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-white/10 text-slate-200 border border-white/10">
              PostgreSQL & TypeORM
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-white/10 text-slate-200 border border-white/10">
              Soporte TI & Hardware
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
