"use client";
import { useState, useEffect, useRef, useCallback } from "react";

const QUOTES = [
  {
    text: "The forest mist palette made our product feel calm without losing clarity.",
    name: "Mara Ellin",
    role: "Product lead",
    src: "/lab/testimonial-card/avatar-0.svg",
  },
  {
    text: "We shipped the showcase in a day; the layout held up on every breakpoint we tested.",
    name: "Jonah Pierce",
    role: "Engineering",
    src: "/lab/testimonial-card/avatar-1.svg",
  },
  {
    text: "Clients finally described the brand as grounded and premium in the same breath.",
    name: "Sela Whit",
    role: "Creative director",
    src: "/lab/testimonial-card/avatar-2.svg",
  },
];

const TITLE_ID = "lab-tc-title";
const ROTATE_MS = 3000;

export default function TestimonialCard() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [avatarOk, setAvatarOk] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const scheduleNext = useCallback(() => {
    clearTimer();
    if (paused || reducedMotion) return;
    timerRef.current = setTimeout(() => {
      setIndex((i) => (i + 1) % QUOTES.length);
    }, ROTATE_MS);
  }, [paused, reducedMotion, clearTimer]);

  useEffect(() => {
    scheduleNext();
    return clearTimer;
  }, [index, scheduleNext, clearTimer]);

  useEffect(() => {
    setAvatarOk(true);
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth === 0) setAvatarOk(false);
  }, [index]);

  const goTo = (i: number) => {
    setIndex(i);
    scheduleNext();
  };

  const q = QUOTES[index];

  return (
    <section
      data-lab="testimonial-card"
      aria-labelledby={TITLE_ID}
      className="lab-tc"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        scheduleNext();
      }}
    >
      <h2 id={TITLE_ID}>What people say</h2>
      <figure className="lab-tc-card">
        <blockquote data-index={index} className="lab-tc-quote">
          {q.text}
        </blockquote>
        <figcaption className="lab-tc-meta">
          {avatarOk ? (
            <img
              ref={imgRef}
              data-art="image"
              src={q.src}
              width={48}
              height={48}
              alt=""
              className="lab-tc-avatar"
              onLoad={() => setAvatarOk(true)}
              onError={() => setAvatarOk(false)}
            />
          ) : (
            <span data-art="fallback" aria-hidden="true" className="lab-tc-avatar-fb" />
          )}
          <div className="lab-tc-who">
            <strong>{q.name}</strong>
            <span className="label">{q.role}</span>
          </div>
        </figcaption>
      </figure>
      <div className="lab-dots" role="tablist" aria-label="Quotes">
        {QUOTES.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-label={`Show quote ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            className="lab-tc-dot"
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <p className="lab-note">
        Example data: these quotes and people are invented.
      </p>
      <style>{`
        .lab-tc { width: min(720px, 100%); margin: 8px auto 56px; color: var(--mist, #F2EFE6); }
        .lab-tc h2 { font-family: var(--serif); font-weight: 400; font-size: 30px; line-height: 1.15; margin: 0 0 20px; color: var(--mist, #F2EFE6); }
        .lab-tc-card { margin: 0; border: 1px solid rgba(176,203,188,0.28); border-radius: 16px; padding: 24px; background: rgba(18,26,22,0.35); }
        .lab-tc-quote { margin: 0 0 20px; font-family: var(--serif); font-weight: 400; font-size: 22px; line-height: 1.45; color: var(--mist, #F2EFE6); }
        .lab-tc-meta { display: flex; align-items: center; gap: 14px; margin: 0; }
        .lab-tc-avatar, .lab-tc-avatar-fb { width: 48px; height: 48px; border-radius: 50%; flex-shrink: 0; object-fit: cover; }
        .lab-tc-avatar-fb { display: block; background: rgba(176,203,188,0.25); border: 1px solid rgba(176,203,188,0.35); }
        .lab-tc-who { display: flex; flex-direction: column; gap: 4px; }
        .lab-tc-who strong { font-family: var(--sans); font-weight: 600; font-size: 15px; color: var(--mist, #F2EFE6); }
        .lab-tc-who .label { font-family: var(--sans); font-weight: 500; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--sage); }
        .lab-dots { display: flex; justify-content: center; gap: 10px; margin: 18px 0 14px; }
        .lab-tc-dot { width: 10px; height: 10px; padding: 0; border-radius: 50%; border: 1px solid rgba(176,203,188,0.55); background: transparent; cursor: pointer; }
        .lab-tc-dot[aria-current="true"] { background: var(--sage); border-color: var(--sage); }
        .lab-tc-dot:focus-visible { outline: 2px solid var(--sage); outline-offset: 3px; }
        .lab-note { margin: 0; font-family: var(--sans); font-size: 14px; line-height: 1.5; color: rgba(232,238,233,0.85); text-align: center; }
        @media (prefers-reduced-motion: reduce) {
          .lab-tc-card, .lab-tc-dot { transition: none; }
        }
      `}</style>
    </section>
  );
}