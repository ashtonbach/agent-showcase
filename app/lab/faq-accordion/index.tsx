"use client";

import { useId, useState } from "react";

const FAQ = [
  {
    q: "What is the agent showcase?",
    a: "It is a timed live run where specialist agents each take a role—coder, reviewer, QA, and design—and ship a small UI feature from a written spec onto a preview deployment.",
  },
  {
    q: "What does the gate check before merge?",
    a: "An automated gate enforces allowed files, line limits, banned APIs, a production build, layout at mobile and desktop widths, and functional behavior such as accordion semantics.",
  },
  {
    q: "How do coder and reviewer work together?",
    a: "The coder implements the lab slot, runs SHIP to self-check and push, then hands off to the reviewer; fix rounds apply only the notes returned until checks pass.",
  },
  {
    q: "Where does the feature render on the page?",
    a: "Each run swaps the single lab import in the app shell so the new section mounts under the page title, styled inside its own scoped classes without leaking globals.",
  },
] as const;

export default function FaqAccordion() {
  const uid = useId();
  const titleId = `${uid}-h`;
  const [open, setOpen] = useState<number | null>(null);

  const onToggle = (i: number) => {
    setOpen((prev) => (prev === i ? null : i));
  };

  return (
    <section data-lab="faq-accordion" aria-labelledby={titleId} className="lab-root">
      <h2 id={titleId} className="lab-h2">
        How the showcase works
      </h2>
      <div className="lab-card">
        {FAQ.map((item, i) => {
          const panelId = `${uid}-p${i}`;
          const btnId = `${uid}-b${i}`;
          const expanded = open === i;
          return (
            <div key={item.q} className="lab-row">
              <h3 className="lab-h3">
                <button
                  type="button"
                  id={btnId}
                  className="lab-btn"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => onToggle(i)}
                >
                  <span className="lab-q">{item.q}</span>
                  <span className="lab-mark" aria-hidden="true">
                    {expanded ? "−" : "+"}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                hidden={!expanded}
                className="lab-panel"
              >
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
      <style>{`
        .lab-root { width: min(720px, 100%); margin: 8px auto 56px; color: var(--mist, #f2efe6); }
        .lab-h2 { font-family: var(--serif); font-weight: 400; font-size: 30px; line-height: 1.25; margin: 0 0 20px; }
        .lab-card {
          border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 8px 24px 16px;
          background: rgba(18, 26, 22, 0.35);
        }
        .lab-row + .lab-row { border-top: 1px solid rgba(176, 203, 188, 0.2); }
        .lab-h3 { margin: 0; font: inherit; }
        .lab-btn {
          width: 100%; display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
          padding: 16px 0; background: none; border: none; color: inherit; cursor: pointer; text-align: left;
          font-family: var(--sans); font-size: 1rem; font-weight: 500; line-height: 1.45;
        }
        .lab-btn:focus-visible { outline: 2px solid var(--sage); outline-offset: 3px; border-radius: 4px; }
        .lab-mark { flex-shrink: 0; color: var(--sage); font-size: 1.25rem; line-height: 1.2; width: 1.25rem; text-align: center; }
        .lab-panel { padding: 0 0 16px; font-family: var(--sans); font-size: 0.95rem; line-height: 1.55; color: #e8eee9; }
        .lab-panel p { margin: 0; }
        @media (prefers-reduced-motion: no-preference) {
          .lab-panel { transition: opacity 0.2s ease; }
        }
      `}</style>
    </section>
  );
}