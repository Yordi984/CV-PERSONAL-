import React, { useEffect, useRef, useState } from "react";
import Header from "./components/header";
import Banner from "./components/banner";
import Projects from "./components/Projects";
import ExperienceAndContact from "./components/ExperienceAndContact";

const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const glowTopRef = useRef(null);
  const glowBottomRef = useRef(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Efecto parallax ambiental sutil en GPU + botón volver arriba
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY || 0;

      if (!reducedMotion) {
        if (glowTopRef.current) {
          glowTopRef.current.style.transform = `translate3d(0, ${Math.round(y * 0.12)}px, 0)`;
        }
        if (glowBottomRef.current) {
          glowBottomRef.current.style.transform = `translate3d(0, ${Math.round(-y * 0.08)}px, 0)`;
        }
      }

      const shouldShow = y > 380;
      setShowTopBtn((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-[#060A16] text-white overflow-x-clip">
      {/* Orbes ambientales con parallax suave en compositor */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div
          ref={glowTopRef}
          className="absolute -top-32 -left-24 w-72 sm:w-[28rem] h-72 sm:h-[28rem] rounded-full bg-sky-500/10 blur-3xl"
          style={{ willChange: "transform" }}
        />
        <div
          ref={glowBottomRef}
          className="absolute top-[55%] -right-24 w-72 sm:w-[26rem] h-72 sm:h-[26rem] rounded-full bg-indigo-500/10 blur-3xl"
          style={{ willChange: "transform" }}
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Banner />
          <Projects />
          <ExperienceAndContact />
        </main>
        <footer className="px-4 sm:px-8 md:px-12 lg:px-24 py-8 border-t border-white/10 text-xs text-slate-400">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <p>
              © {CURRENT_YEAR} Yordi Ruiz Madrigal · Cancún, México
            </p>
            <a
              href="#inicio"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-300 transition-colors py-1"
            >
              Volver al inicio
              <svg
                aria-hidden="true"
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
            </a>
          </div>
        </footer>
      </div>

      {/* Botón flotante volver arriba */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Volver arriba"
        className={`fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-sky-500/90 hover:bg-sky-400 text-[#060A16] shadow-lg shadow-sky-500/20 flex items-center justify-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
          showTopBtn
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <svg
          aria-hidden="true"
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
