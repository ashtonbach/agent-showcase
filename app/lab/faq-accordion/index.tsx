"use client";
import { useCallback, useId, useState } from "react";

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

export default function FaqAccordion() {
  const titleId = useId();
  const [open, setOpen] = useState<number | null>(null);
  const toggle = useCallback((index: number) => {
    setOpen((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section data-lab="faq-accordion" aria-labelledby={titleId}>
      <h2 id={titleId} className="lab-title">
        How the showcase works
      </h2>
      <div className="lab-card">
        {ITEMS.map((item, index) => {
          const panelId = `${titleId}-panel-${index}`;
          const expanded = open === index;
          return (
            <div key={item.q} className="lab-row">
              <h3 className="lab-visually-hidden">{item.q}</h3>
              <button
                type="button"
                className="lab-trigger"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                <span className="lab-question">{item.q}</span>
                <span className="lab-mark" aria-hidden="true">
                  {expanded ? "−" : "+"}
                </span>
              </button>
              <div
                id={panelId}
                role="region"
                hidden={!expanded}
                className="lab-answer"
              >
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
      <style>{`
[data-lab="faq-accordion"] { width: min(720px, 100%); margin: 8px auto 56px; color: var(--mist, #f2efe6); }
[data-lab="faq-accordion"] .lab-title { margin: 0 0 20px; font-family: var(--serif); font-weight: 400; font-size: 30px; line-height: 1.2; color: var(--mist, #f2efe6); }
[data-lab="faq-accordion"] .lab-card { border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 8px 24px 16px; box-sizing: border-box; }
[data-lab="faq-accordion"] .lab-row { border-top: 1px solid rgba(176, 203, 188, 0.2); }
[data-lab="faq-accordion"] .lab-row:first-child { border-top: none; }
[data-lab="faq-accordion"] .lab-visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
[data-lab="faq-accordion"] .lab-trigger { width: 100%; display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 16px 0; border: none; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
[data-lab="faq-accordion"] .lab-trigger:hover .lab-question { color: var(--sage, #b0cbbc); }
[data-lab="faq-accordion"] .lab-trigger:focus-visible { outline: 2px solid var(--sage, #b0cbbc); outline-offset: 4px; border-radius: 4px; }
[data-lab="faq-accordion"] .lab-question { flex: 1; font-family: var(--sans); font-weight: 500; font-size: 1rem; line-height: 1.45; }
[data-lab="faq-accordion"] .lab-mark { flex-shrink: 0; font-size: 1.25rem; line-height: 1; color: var(--sage, #b0cbbc); font-family: var(--sans); }
[data-lab="faq-accordion"] .lab-answer { padding: 0 0 16px; }
[data-lab="faq-accordion"] .lab-answer p { margin: 0; line-height: 1.55; color: var(--mist, #e8eee9); font-size: 0.98rem; }
@media (prefers-reduced-motion: reduce) { [data-lab="faq-accordion"] .lab-trigger { transition: none; } }
`}</style>
    </section>
  );
}