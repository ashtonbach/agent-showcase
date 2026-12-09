"use client";
import { useEffect, useRef, useState } from "react";

const STATS = [
  { final: "24", label: "Years in craft" },
  { final: "180", label: "Shipped releases" },
  { final: "12", label: "Core disciplines" },
];

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export default function AnimatedCounter() {
  const rootRef = useRef<HTMLElement>(null);
  const [display, setDisplay] = useState(() => STATS.map(() => "0"));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const showFinal = () => setDisplay(STATS.map((s) => s.final));

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((e) => e.isIntersecting);
        if (!hit) return;
        observer.disconnect();
        if (reduced) {
          showFinal();
          return;
        }
        const targets = STATS.map((s) => Number(s.final));
        const t0 = performance.now();
        const duration = 1200;
        const frame = (now: number) => {
          const p = Math.min(1, (now - t0) / duration);
          const e = easeOutCubic(p);
          if (p >= 1) {
            showFinal();
            return;
          }
          setDisplay(
            targets.map((n, i) => String(Math.round(n * e)))
          );
          requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      data-lab="animated-counter"
      aria-labelledby="animated-counter-title"
    >
      <h2 id="animated-counter-title">Impact in motion</h2>
      <ul className="lab-stats" role="list">
        {STATS.map((stat, i) => (
          <li key={stat.label} className="lab-stat">
            <strong data-final={stat.final}>{display[i]}</strong>
            <span className="lab-stat-label">{stat.label}</span>
          </li>
        ))}
      </ul>
      <p className="lab-note">Example data: illustrative counts for this showcase.</p>
      <style>{`
        [data-lab="animated-counter"] {
          width: min(960px, 100%);
          margin: 8px auto 56px;
          padding: 24px;
          border: 1px solid rgba(176, 203, 188, 0.28);
          border-radius: 16px;
          color: var(--mist, #f2efe6);
        }
        [data-lab="animated-counter"] h2 {
          font-family: var(--serif);
          font-weight: 400;
          font-size: 30px;
          line-height: 1.2;
          margin: 0 0 20px;
          color: var(--mist, #f2efe6);
        }
        .lab-stats {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        .lab-stat {
          text-align: center;
          padding: 12px 8px;
          border-radius: 12px;
          background: rgba(18, 26, 22, 0.35);
        }
        .lab-stat strong {
          display: block;
          font-family: var(--serif);
          font-size: clamp(2rem, 6vw, 2.75rem);
          font-weight: 400;
          line-height: 1.1;
          color: var(--sage, #b0cbbc);
        }
        .lab-stat-label {
          display: block;
          margin-top: 8px;
          font-family: var(--sans);
          font-weight: 500;
          font-size: 0.7rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #e8eee9;
        }
        .lab-note {
          margin: 20px 0 0;
          font-size: 0.9rem;
          line-height: 1.5;
          color: #e8eee9;
        }
        @media (max-width: 520px) {
          .lab-stats { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}