import React, { useRef } from "react";

export default function ProjectCard({
  title,
  role,
  description,
  webpImage,
  fallbackImage,
  tags = [],
  url,
  status,
}) {
  const cardRef = useRef(null);
  const rectRef = useRef(null);
  const rafRef = useRef(0);

  const handleMouseEnter = () => {
    if (
      cardRef.current &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  };

  const handleMouseMove = (e) => {
    const rect = rectRef.current;
    const el = cardRef.current;
    if (!rect || !el) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        el.style.setProperty("--x", `${x}px`);
        el.style.setProperty("--y", `${y}px`);
      });
    }
  };

  const isLive = Boolean(url);

  const cardContent = (
    <article
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col justify-between h-full rounded-2xl bg-white/[0.025] border border-white/10 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 active:scale-[0.99]"
    >
      {/* Luz sutil que sigue al cursor en desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 hidden md:block"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(56, 189, 248, 0.14), transparent 65%)",
        }}
      />

      <div className="relative z-10">
        <figure className="w-full aspect-video overflow-hidden bg-[#060A16] border-b border-white/10">
          <picture>
            <source srcSet={webpImage} type="image/webp" />
            <img
              src={fallbackImage}
              alt={`Vista previa de ${title}`}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </picture>
        </figure>

        <div className="p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            {role && (
              <span className="uppercase tracking-wider text-sky-400 font-semibold">
                {role}
              </span>
            )}
            {status && !isLive && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                {status}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
              {title}
            </h3>
            {isLive && (
              <svg
                aria-hidden="true"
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

          <p className="text-sm text-slate-300 leading-relaxed">{description}</p>
        </div>
      </div>

      {tags.length > 0 && (
        <div className="relative z-10 px-5 sm:px-6 pb-5 sm:pb-6 pt-1 flex flex-wrap gap-2">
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
