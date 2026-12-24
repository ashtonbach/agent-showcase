"use client";

import { useCallback, useId, useState, type KeyboardEvent } from "react";

const STEPS = [
  {
    label: "Design",
    text: "Hazel defines Forest Mist styling and any artwork slots for the feature while the run is live.",
  },
  {
    label: "Code",
    text: "Alder writes the lab component on the run branch, runs the ship gate, and pushes for review.",
  },
  {
    label: "Ship",
    text: "Rowan reviews the change, Cedar checks behavior on preview, and the operator merges when green.",
  },
];

export default function LabTabs() {
  const uid = useId();
  const titleId = `${uid}-title`;
  const [active, setActive] = useState(0);

  const tid = (i: number) => `${uid}-t${i}`;
  const pid = (i: number) => `${uid}-p${i}`;

  const pick = (i: number) => {
    setActive(i);
    document.getElementById(tid(i))?.focus();
  };

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const delta = e.key === "ArrowRight" ? 1 : -1;
      const next = (active + delta + STEPS.length) % STEPS.length;
      pick(next);
    },
    [active, uid],
  );

  const css = `
[data-lab="tabs"]{width:min(720px,100%);margin:8px auto 56px;color:var(--mist,#F2EFE6);font-family:var(--sans),system-ui,sans-serif}
[data-lab="tabs"] h2{margin:0 0 20px;font-family:var(--serif),Georgia,serif;font-weight:400;font-size:30px;line-height:1.2;color:var(--mist,#F2EFE6)}
.lab-tabs-card{border:1px solid rgba(176,203,188,0.28);border-radius:16px;padding:24px;background:rgba(18,26,22,0.35)}
.lab-tablist{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 20px;padding:0;list-style:none}
.lab-tab{font:inherit;cursor:pointer;padding:10px 16px;border-radius:10px;border:1px solid rgba(176,203,188,0.28);background:transparent;color:var(--mist,#E8EEE9);transition:background .2s,border-color .2s}
.lab-tab[aria-selected="true"]{background:rgba(176,203,188,0.14);border-color:var(--sage);color:var(--mist,#F2EFE6)}
.lab-tab:focus-visible{outline:2px solid var(--sage);outline-offset:2px}
.lab-panel{margin:0;font-size:16px;line-height:1.55;color:var(--mist,#E8EEE9)}
.lab-panel-label{font-family:var(--sans),system-ui,sans-serif;font-weight:500;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:var(--sage);margin:0 0 8px}
@media (prefers-reduced-motion:reduce){.lab-tab{transition:none}}
`;

  return (
    <section data-lab="tabs" aria-labelledby={titleId}>
      <style>{css}</style>
      <h2 id={titleId}>How this showcase run works</h2>
      <div className="lab-tabs-card">
        <div
          role="tablist"
          aria-label="Showcase team steps"
          className="lab-tablist"
          onKeyDown={onKeyDown}
        >
          {STEPS.map((s, i) => (
            <button
              key={s.label}
              type="button"
              role="tab"
              id={tid(i)}
              aria-selected={active === i}
              aria-controls={pid(i)}
              tabIndex={active === i ? 0 : -1}
              className="lab-tab"
              onClick={() => pick(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
        {STEPS.map((s, i) => (
          <div
            key={s.label}
            role="tabpanel"
            id={pid(i)}
            aria-labelledby={tid(i)}
            hidden={active !== i}
            className="lab-panel"
          >
            <p className="lab-panel-label">{s.label}</p>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}