"use client";

import { useEffect, useId, useRef, useState } from "react";

const STATS = [
  { final: "240", label: "Acres under stewardship" },
  { final: "18", label: "Native tree species" },
  { final: "92%", label: "Canopy cover goal" },
] as const;

const DURATION_MS = 1200;

function parseStat(finalText: string): { target: number; suffix: string } {
  const m = finalText.match(/^(\d+)(.*)$/);
  if (!m) return { target: 0, suffix: finalText };
  return { target: Number(m[1]), suffix: m[2] ?? "" };
}

function formatValue(n: number, suffix: string): string {
  return `${Math.round(n)}${suffix}`;
}

export default function AnimatedCounterLab() {
  const base = useId().replace(/:/g, "");
  const titleId = `${base}-title`;
  const sectionRef = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(() => STATS.map(() => "0"));
  const ranRef = useRef(false);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(STATS.map((s) => s.final));
      ranRef.current = true;
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const run = () => {
      if (ranRef.current) return;
      ranRef.current = true;
      const parsed = STATS.map((s) => parseStat(s.final));
      const start = performance.now();

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION_MS);
        const eased = 1 - (1 - t) * (1 - t);
        setShown(
          parsed.map((p, i) =>
            t >= 1 ? STATS[i].final : formatValue(p.target * eased, p.suffix),
          ),
        );
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-lab="animated-counter"
      aria-labelledby={titleId}
      className="lab-ac"
    >
      <h2 id={titleId}>Forest impact at a glance</h2>
      <ul className="lab-ac-grid" aria-label="Impact statistics">
        {STATS.map((s, i) => (
          <li key={s.label} className="lab-ac-card">
            <strong data-final={s.final} className="lab-ac-value">
              {shown[i]}
            </strong>
            <span className="lab-ac-label">{s.label}</span>
          </li>
        ))}
      </ul>
      <p className="lab-ac-note">Example data: illustrative figures for the demo layout.</p>
      <style>{`
        .lab-ac { width: min(960px, 100%); margin: 8px auto 56px; padding: 0 16px; box-sizing: border-box; }
        .lab-ac h2 { font-family: var(--serif); font-weight: 400; font-size: 30px; line-height: 1.25; color: var(--mist); margin: 0 0 20px; }
        .lab-ac-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        .lab-ac-card { border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 24px; text-align: center; }
        .lab-ac-value { display: block; font-family: var(--serif); font-weight: 400; font-size: 36px; line-height: 1.1; color: var(--mist); margin-bottom: 8px; }
        .lab-ac-label { display: block; font-family: var(--sans); font-weight: 500; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--sage); }
        .lab-ac-note { margin: 20px 0 0; font-family: var(--sans); font-size: 14px; line-height: 1.5; color: #e8eee9; }
        @media (max-width: 520px) { .lab-ac-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}