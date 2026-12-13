"use client";

import { useEffect, useRef, useState } from "react";

/** Warm brand preloader. Short, honest, and skipped for reduced motion. */
export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = reduced ? 0 : 750;

    const leaveTimer = window.setTimeout(() => {
      setLeaving(true);
      timer.current = window.setTimeout(() => setHidden(true), reduced ? 0 : 500);
    }, wait);

    return () => {
      window.clearTimeout(leaveTimer);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={`preloader${leaving ? " is-leaving" : ""}`} aria-hidden="true">
      <div className="preloader__inner">
        <span className="preloader__logo">
          UKASHA KHAN<span>.</span>
        </span>
        <span className="preloader__bar">
          <span className="preloader__fill" />
        </span>
      </div>
    </div>
  );
}
