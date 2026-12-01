import React, { useRef } from "react";

export default function ProjectCard({
  title,
  role,
  description,
  image,
  tags = [],
  url,
  status,
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  const isLive = Boolean(url);

  const cardContent = (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col justify-between h-full rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40"
    >
      {/* Luz sutil que sigue al cursor (misma paleta sky-400 del banner) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(56, 189, 248, 0.14), transparent 65%)",
        }}
      />

      <div className="relative z-10">
        {/* Vista previa limpia */}
        <figure className="w-full aspect-video overflow-hidden bg-[#060A16] border-b border-white/10">
          <img
            src={image}
            alt={`Vista previa de ${title}`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </figure>

        {/* Contenido */}
        <div className="p-6 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            {role && (
              <span className="uppercase tracking-wider text-sky-400 font-semibold">
                {role}
              </span>
            )}
            {status && !isLive && (
              <span className="text-slate-400 font-medium">{status}</span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
              {title}
            </h3>
            {isLive && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-slate-400 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7M7 7h10v10"
                />
              </svg>
            )}
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Mismas píldoras del banner para mantener coherencia visual */}
      {tags.length > 0 && (
        <div className="relative z-10 px-6 pb-6 pt-1 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-slate-300 border border-white/10 group-hover:border-white/15 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );

  if (isLive) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visitar ${title}`}
        className="block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        {cardContent}
      </a>
    );
  }

  return <div className="block h-full">{cardContent}</div>;
}
