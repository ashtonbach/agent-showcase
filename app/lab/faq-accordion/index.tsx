"use client";

import { useId, useState } from "react";

const ITEMS = [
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

export default function Lab() {
  const titleId = useId();
  const [open, setOpen] = useState<number | null>(null);
  const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i));

  return (
    <section data-lab="faq-accordion" aria-labelledby={titleId}>
      <h2 id={titleId}>How the showcase works</h2>
      <div className="lab-wrap">
        {ITEMS.map((item, i) => {
          const panelId = `${titleId}-p${i}`;
          const expanded = open === i;
          return (
            <div key={item.q} className="lab-item">
              <button
                type="button"
                className="lab-btn"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(i)}
              >
                <span className="lab-q">{item.q}</span>
                <span className="lab-sign" aria-hidden="true">
                  {expanded ? "−" : "+"}
                </span>
              </button>
              <div id={panelId} role="region" className="lab-panel" hidden={!expanded}>
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
      <style>{`
        [data-lab="faq-accordion"] { width: min(720px, 100%); margin: 8px auto 56px; color: var(--mist, #E8EEE9); }
        [data-lab="faq-accordion"] .lab-wrap {
          border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 8px 24px 16px; background: rgba(18, 26, 22, 0.35);
        }
        [data-lab="faq-accordion"] .lab-item { border-bottom: 1px solid rgba(176, 203, 188, 0.18); }
        [data-lab="faq-accordion"] .lab-item:last-child { border-bottom: none; }
        [data-lab="faq-accordion"] .lab-btn {
          width: 100%; display: flex; align-items: flex-start; gap: 16px; padding: 16px 0; margin: 0; border: none; background: transparent;
          color: inherit; font: inherit; text-align: left; cursor: pointer;
        }
        [data-lab="faq-accordion"] .lab-btn:focus-visible { outline: 2px solid var(--sage, #B0CBBC); outline-offset: 4px; border-radius: 4px; }
        [data-lab="faq-accordion"] .lab-q { flex: 1; font-family: var(--sans); font-weight: 500; font-size: 1rem; line-height: 1.4; }
        [data-lab="faq-accordion"] .lab-sign {
          flex-shrink: 0; width: 1.5rem; text-align: center; font-size: 1.25rem; line-height: 1.4; color: var(--sage, #B0CBBC);
        }
        [data-lab="faq-accordion"] .lab-panel { padding: 0 0 16px; }
        [data-lab="faq-accordion"] .lab-panel[hidden] { display: none; }
        [data-lab="faq-accordion"] .lab-panel p { margin: 0; font-family: var(--sans); font-size: 0.95rem; line-height: 1.55; color: #F2EFE6; opacity: 0.92; }
        @media (prefers-reduced-motion: no-preference) {
          [data-lab="faq-accordion"] .lab-panel { animation: lab-fade 0.2s ease; }
          @keyframes lab-fade { from { opacity: 0; } to { opacity: 1; } }
        }
      `}</style>
    </section>
  );
}