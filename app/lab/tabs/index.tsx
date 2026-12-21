"use client";

import { useCallback, useState, type KeyboardEvent } from "react";

const STEPS = [
  {
    label: "Design",
    text: "Hazel shapes the Forest Mist look and any artwork for the feature slot before and while the coder builds.",
  },
  {
    label: "Build",
    text: "Alder writes a new client component in the lab from the run spec, then ships through the gate on the feature branch.",
  },
  {
    label: "Ship",
    text: "Rowan reviews the diff and checks; Cedar runs QA on the preview. The operator merges after the gate passes.",
  },
] as const;

const TAB_COUNT = STEPS.length;

export default function TabsLab() {
  const [selected, setSelected] = useState(0);
  const headingId = "lab-tabs-heading";

  const focusTab = useCallback((index: number) => {
    const el = document.getElementById(`lab-tabs-tab-${index}`);
    el?.focus();
  }, []);

  const selectTab = useCallback(
    (index: number) => {
      setSelected(index);
      focusTab(index);
    },
    [focusTab],
  );

  const onTabListKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const delta = e.key === "ArrowRight" ? 1 : -1;
    const next = (selected + delta + TAB_COUNT) % TAB_COUNT;
    setSelected(next);
    focusTab(next);
  };

  return (
    <section data-lab="tabs" aria-labelledby={headingId}>
      <style>{`
        [data-lab="tabs"] {
          width: min(720px, 100%);
          margin: 8px auto 56px;
          color: var(--mist, #f2efe6);
          font-family: var(--sans, system-ui, sans-serif);
        }
        [data-lab="tabs"] h2 {
          margin: 0 0 20px;
          font-family: var(--serif, Georgia, serif);
          font-weight: 400;
          font-size: 30px;
          line-height: 1.25;
          color: var(--mist, #f2efe6);
        }
        [data-lab="tabs"] .lab-card {
          border: 1px solid rgba(176, 203, 188, 0.28);
          border-radius: 16px;
          padding: 24px;
          background: rgba(18, 26, 22, 0.35);
        }
        [data-lab="tabs"] .lab-tablist {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }
        [data-lab="tabs"] .lab-tab {
          flex: 1 1 auto;
          min-width: 0;
          padding: 10px 14px;
          border: 1px solid rgba(176, 203, 188, 0.28);
          border-radius: 10px;
          background: transparent;
          color: var(--mist, #f2efe6);
          font-family: var(--sans, system-ui, sans-serif);
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          cursor: pointer;
        }
        [data-lab="tabs"] .lab-tab[aria-selected="true"] {
          border-color: var(--sage, #b0cbb8);
          background: rgba(176, 203, 188, 0.12);
          color: var(--sage, #b0cbb8);
        }
        [data-lab="tabs"] .lab-tab:focus-visible {
          outline: 2px solid var(--sage, #b0cbb8);
          outline-offset: 2px;
        }
        [data-lab="tabs"] .lab-panel p {
          margin: 0;
          font-size: 16px;
          line-height: 1.55;
          color: #e8eee9;
        }
        @media (prefers-reduced-motion: reduce) {
          [data-lab="tabs"] .lab-tab {
            transition: none;
          }
        }
      `}</style>
      <h2 id={headingId}>How the showcase team works</h2>
      <div className="lab-card">
        <div
          role="tablist"
          aria-label="Showcase workflow steps"
          className="lab-tablist"
          onKeyDown={onTabListKeyDown}
        >
          {STEPS.map((step, i) => {
            const tabId = `lab-tabs-tab-${i}`;
            const panelId = `lab-tabs-panel-${i}`;
            return (
              <button
                key={tabId}
                type="button"
                role="tab"
                id={tabId}
                aria-selected={selected === i}
                aria-controls={panelId}
                tabIndex={selected === i ? 0 : -1}
                className="lab-tab"
                onClick={() => selectTab(i)}
              >
                {step.label}
              </button>
            );
          })}
        </div>
        {STEPS.map((step, i) => {
          const tabId = `lab-tabs-tab-${i}`;
          const panelId = `lab-tabs-panel-${i}`;
          return (
            <div
              key={panelId}
              role="tabpanel"
              id={panelId}
              aria-labelledby={tabId}
              hidden={selected !== i}
              className="lab-panel"
            >
              <p>{step.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}