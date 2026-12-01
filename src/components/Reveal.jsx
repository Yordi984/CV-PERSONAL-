import React, { useEffect, useRef, useState } from "react";

// Pool compartido de IntersectionObservers para evitar crear un observer por elemento
const observerPool = new Map();
const callbacks = new WeakMap();

function getSharedObserver(threshold, rootMargin) {
  const key = `${threshold}|${rootMargin}`;
  if (observerPool.has(key)) {
    return observerPool.get(key);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const cb = callbacks.get(entry.target);
          if (cb) {
            cb();
            callbacks.delete(entry.target);
          }
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold, rootMargin },
  );

  observerPool.set(key, observer);
  return observer;
}

export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 14,
  scale = 1,
  duration = 650,
  threshold = 0.08,
  rootMargin = "0px 0px -32px 0px",
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [settled, setSettled] = useState(shown);

  useEffect(() => {
    if (shown) return;
    const el = ref.current;
    if (!el) return;

    const observer = getSharedObserver(threshold, rootMargin);
    callbacks.set(el, () => setShown(true));
    observer.observe(el);

    return () => {
      callbacks.delete(el);
      observer.unobserve(el);
    };
  }, [shown, threshold, rootMargin]);

  useEffect(() => {
    if (!shown || settled) return;
    const timer = window.setTimeout(() => {
      setSettled(true);
    }, duration + delay + 50);
    return () => window.clearTimeout(timer);
  }, [shown, settled, duration, delay]);

  return (
    <div
      ref={ref}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown
          ? "translate3d(0, 0, 0) scale(1)"
          : `translate3d(0, ${y}px, 0) scale(${scale})`,
        transition: settled
          ? undefined
          : `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: settled ? "auto" : "opacity, transform",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
