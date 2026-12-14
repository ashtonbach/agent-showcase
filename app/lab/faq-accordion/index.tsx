"use client";
import { useCallback, useId, useState } from "react";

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

export default function Lab() {
  const base = useId();
  const headingId = `${base}-title`;
  const [open, setOpen] = useState<number | null>(null);
  const toggle = useCallback((i: number) => {
    setOpen((cur) => (cur === i ? null : i));
  }, []);

  return (
    <section data-lab="faq-accordion" aria-labelledby={headingId} className="lab-wrap">
      <style>{`
        .lab-wrap{max-width:min(720px,100%);margin:8px auto 56px;color:var(--mist,#F2EFE6);font-family:var(--sans),system-ui,sans-serif}
        .lab-wrap h2{font-family:var(--serif),Georgia,serif;font-weight:400;font-size:30px;line-height:1.25;margin:0 0 20px;color:var(--mist,#F2EFE6)}
        .lab-card{border:1px solid rgba(176,203,188,0.28);border-radius:16px;padding:4px 24px;background:rgba(18,26,22,0.35)}
        .lab-item{border-bottom:1px solid rgba(176,203,188,0.2)}
        .lab-item:last-child{border-bottom:none}
        .lab-q{width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 0;margin:0;border:none;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
        .lab-q:hover{color:var(--sage,#B0CBBC)}
        .lab-q:focus-visible{outline:2px solid var(--sage,#B0CBBC);outline-offset:2px;border-radius:4px}
        .lab-mark{flex:0 0 auto;font-size:22px;line-height:1;color:var(--sage,#B0CBBC)}
        .lab-a{padding:0 0 18px;line-height:1.55;color:#E8EEE9;font-size:15px}
        @media(prefers-reduced-motion:reduce){.lab-q,.lab-a{transition:none}}
      `}</style>
      <h2 id={headingId}>How the showcase works</h2>
      <div className="lab-card">
        {FAQ.map((item, i) => {
          const pid = `${base}-p${i}`;
          const exp = open === i;
          return (
            <div key={item.q} className="lab-item">
              <button
                type="button"
                className="lab-q"
                aria-expanded={exp}
                aria-controls={pid}
                onClick={() => toggle(i)}
              >
                <span>{item.q}</span>
                <span className="lab-mark" aria-hidden="true">
                  {exp ? "−" : "+"}
                </span>
              </button>
              <div id={pid} role="region" className="lab-a" hidden={!exp}>
                {item.a}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}