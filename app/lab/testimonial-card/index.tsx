"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

const QUOTES = [
  {
    text: "The run felt like watching a small studio ship a polished slice, not a throwaway demo.",
    name: "Mira Chen",
    role: "Product lead",
    src: "/lab/testimonial-card/avatar-0.svg",
  },
  {
    text: "Every handoff had a clear owner, and the gate caught issues before they reached production.",
    name: "Jonah Ellis",
    role: "Engineering manager",
    src: "/lab/testimonial-card/avatar-1.svg",
  },
  {
    text: "Review notes were specific enough to fix in one pass without guessing at intent.",
    name: "Sage Porter",
    role: "Design systems",
    src: "/lab/testimonial-card/avatar-2.svg",
  },
] as const;

export default function Lab() {
  const titleId = useId();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  const [reduce, setReduce] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const q = QUOTES[index];

  const pick = useCallback((i: number) => {
    setIndex(i);
    setImgOk(true);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) setImgOk(false);
  }, [index]);

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % QUOTES.length), 3000);
    return () => window.clearInterval(id);
  }, [paused, reduce, index]);

  const onDotKey = (i: number, e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter") pick(i);
  };

  return (
    <section
      data-lab="testimonial-card"
      aria-labelledby={titleId}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <h2 id={titleId}>What people say</h2>
      <div className="lab-card">
        <figure className="lab-figure">
          <blockquote data-index={index} cite="">
            {q.text}
          </blockquote>
          <figcaption>
            {imgOk ? (
              <img
                ref={imgRef}
                data-art="image"
                src={q.src}
                width={48}
                height={48}
                alt=""
                onError={() => setImgOk(false)}
              />
            ) : (
              <span data-art="fallback" aria-hidden="true" className="lab-avatar-fb" />
            )}
            <div className="lab-meta">
              <strong>{q.name}</strong>
              <span className="label">{q.role}</span>
            </div>
          </figcaption>
        </figure>
      </div>
      <div className="lab-dots" role="tablist" aria-label="Quotes">
        {QUOTES.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-label={`Show quote ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            className={i === index ? "lab-dot is-active" : "lab-dot"}
            onClick={() => pick(i)}
            onKeyDown={(e) => onDotKey(i, e)}
          />
        ))}
      </div>
      <p className="lab-note">Example data: these quotes and people are invented.</p>
      <style>{`
        [data-lab="testimonial-card"] { width: min(720px, 100%); margin: 8px auto 56px; color: var(--mist, #f2efe6); }
        [data-lab="testimonial-card"] h2 { font: 400 30px/1.2 var(--serif, Georgia, serif); margin: 0 0 20px; color: var(--mist, #f2efe6); }
        [data-lab="testimonial-card"] .lab-card { border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 24px; }
        [data-lab="testimonial-card"] .lab-figure { margin: 0; }
        [data-lab="testimonial-card"] blockquote { margin: 0 0 20px; font: 400 18px/1.5 var(--sans, system-ui, sans-serif); }
        [data-lab="testimonial-card"] figcaption { display: flex; align-items: center; gap: 14px; }
        [data-lab="testimonial-card"] img, [data-lab="testimonial-card"] .lab-avatar-fb { width: 48px; height: 48px; border-radius: 50%; flex-shrink: 0; }
        [data-lab="testimonial-card"] .lab-avatar-fb { display: block; background: rgba(176, 203, 188, 0.25); }
        [data-lab="testimonial-card"] .lab-meta strong { display: block; font: 600 16px var(--sans, system-ui, sans-serif); }
        [data-lab="testimonial-card"] .label { font: 500 11px/1.3 var(--sans, system-ui, sans-serif); letter-spacing: 0.16em; text-transform: uppercase; color: var(--sage, #b0cbbc); }
        [data-lab="testimonial-card"] .lab-dots { display: flex; justify-content: center; gap: 10px; margin: 18px 0 16px; }
        [data-lab="testimonial-card"] .lab-dot { width: 10px; height: 10px; border-radius: 50%; border: 1px solid rgba(176, 203, 188, 0.55); background: transparent; padding: 0; cursor: pointer; }
        [data-lab="testimonial-card"] .lab-dot.is-active { background: var(--sage, #b0cbbc); border-color: var(--sage, #b0cbbc); }
        [data-lab="testimonial-card"] .lab-dot:focus-visible { outline: 2px solid var(--sage, #b0cbbc); outline-offset: 3px; }
        [data-lab="testimonial-card"] .lab-note { margin: 0; font: 400 14px/1.4 var(--sans, system-ui, sans-serif); color: #e8eee9; opacity: 0.85; }
        @media (prefers-reduced-motion: reduce) { [data-lab="testimonial-card"] .lab-dot { transition: none; } }
      `}</style>
    </section>
  );
}