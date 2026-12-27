"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { final: "500+", label: "Projects shipped" },
  { final: "98%", label: "Client satisfaction" },
  { final: "12", label: "Years building products" },
] as const;

type Parsed = { lead: string; value: number; trail: string };

function parseFinal(final: string): Parsed {
  const m = final.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return { lead: "", value: 0, trail: final };
  return { lead: m[1], value: Number(m[2]), trail: m[3] };
}

function formatValue(p: Parsed, t: number): string {
  const n = p.trail.includes(".") ? t.toFixed(1) : String(Math.round(t));
  return `${p.lead}${n}${p.trail}`;
}

export default function AnimatedCounter() {
  const rootRef = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(() =>
    STATS.map((s) => formatValue(parseFinal(s.final), 0)),
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parsed = STATS.map((s) => parseFinal(s.final));

    const runCount = () => {
      if (reduced) {
        setShown(STATS.map((s) => s.final));
        return;
      }
      const start = performance.now();
      const duration = 1200;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const ease = 1 - (1 - p) ** 3;
        const next = parsed.map((pr, i) =>
          p >= 1 ? STATS[i].final : formatValue(pr, pr.value * ease),
        );
        setShown(next);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          runCount();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      data-lab="animated-counter"
      aria-labelledby="animated-counter-title"
    >
      <h2 id="animated-counter-title">Momentum in numbers</h2>
      <div className="lab-wrap">
        <ul className="lab-grid">
          {STATS.map((s, i) => (
            <li key={s.label} className="lab-stat">
              <strong data-final={s.final}>{shown[i]}</strong>
              <span className="lab-label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="lab-note">Example data: illustrative figures for layout only.</p>
      <style>{`
        [data-lab="animated-counter"] { width: min(960px, 100%); margin: 8px auto 56px; }
        [data-lab="animated-counter"] .lab-wrap {
          border: 1px solid rgba(176, 203, 188, 0.28);
          border-radius: 16px;
          padding: 24px;
        }
        [data-lab="animated-counter"] .lab-grid {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 20px;
          grid-template-columns: repeat(3, 1fr);
        }
        @media (max-width: 640px) {
          [data-lab="animated-counter"] .lab-grid { grid-template-columns: 1fr; }
        }
        [data-lab="animated-counter"] .lab-stat { text-align: center; }
        [data-lab="animated-counter"] strong {
          display: block;
          font-family: var(--serif);
          font-weight: 400;
          font-size: 2.25rem;
          color: var(--mist);
          line-height: 1.1;
        }
        [data-lab="animated-counter"] .lab-label {
          display: block;
          margin-top: 8px;
          font-family: var(--sans);
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-size: 0.72rem;
          color: var(--sage);
        }
        [data-lab="animated-counter"] .lab-note {
          margin: 16px 0 0;
          font-size: 0.9rem;
          color: var(--mist);
          opacity: 0.85;
        }
      `}</style>
    </section>
  );
}