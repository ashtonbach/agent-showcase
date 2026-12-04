"use client";

import { useCallback, useId, useRef, useState, type KeyboardEvent } from "react";

const STEPS = [
  {
    title: "Design",
    body: "Hazel shapes the section in Forest Mist: layout, typography, and any artwork slots before code lands.",
  },
  {
    title: "Build",
    body: "Alder implements the lab feature in React—accessible markup, no network calls, and styles scoped to this section.",
  },
  {
    title: "Review & QA",
    body: "Rowan checks the gate and accessibility; Cedar signs off on behavior. The kit ships one PR when everything passes.",
  },
] as const;

export default function TabsLab() {
  const base = useId().replace(/:/g, "");
  const headingId = `${base}-title`;
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = useCallback((index: number) => {
    tabRefs.current[index]?.focus();
  }, []);

  const select = useCallback(
    (index: number) => {
      const next = ((index % STEPS.length) + STEPS.length) % STEPS.length;
      setSelected(next);
      focusTab(next);
    },
    [focusTab],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      select(index - 1);
    }
  };

  return (
    <section data-lab="tabs" aria-labelledby={headingId} className="lab-wrap">
      <h2 id={headingId}>How the showcase team works</h2>
      <div
        role="tablist"
        aria-label="Showcase workflow steps"
        className="lab-tablist"
      >
        {STEPS.map((step, index) => {
          const tabId = `${base}-tab-${index}`;
          const panelId = `${base}-panel-${index}`;
          const isSelected = selected === index;
          return (
            <button
              key={tabId}
              type="button"
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              role="tab"
              id={tabId}
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              className={`lab-tab${isSelected ? " lab-tab--active" : ""}`}
              onClick={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <span className="lab-tab-step">Step {index + 1}</span>
              <span className="lab-tab-label">{step.title}</span>
            </button>
          );
        })}
      </div>
      {STEPS.map((step, index) => {
        const tabId = `${base}-tab-${index}`;
        const panelId = `${base}-panel-${index}`;
        const isSelected = selected === index;
        return (
          <div
            key={panelId}
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId}
            hidden={!isSelected}
            className="lab-panel"
            tabIndex={0}
          >
            <p className="lab-panel-role">{step.title}</p>
            <p className="lab-panel-body">{step.body}</p>
          </div>
        );
      })}
      <style>{`
        .lab-wrap {
          width: min(720px, 100%);
          margin: 8px auto 56px;
          padding: 0 4px;
        }
        .lab-tablist {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 16px;
        }
        .lab-tab {
          flex: 1 1 120px;
          min-width: 0;
          padding: 12px 14px;
          border: 1px solid rgba(176, 203, 188, 0.28);
          border-radius: 16px;
          background: transparent;
          color: var(--mist, #e8eee9);
          font-family: var(--sans, system-ui, sans-serif);
          text-align: left;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .lab-tab--active {
          border-color: var(--sage, #b0cbbc);
          background: rgba(176, 203, 188, 0.12);
        }
        .lab-tab:focus-visible {
          outline: 2px solid var(--sage, #b0cbbc);
          outline-offset: 2px;
        }
        .lab-tab-step {
          display: block;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--sage, #b0cbbc);
          margin-bottom: 4px;
        }
        .lab-tab-label {
          display: block;
          font-size: 1rem;
        }
        .lab-panel {
          border: 1px solid rgba(176, 203, 188, 0.28);
          border-radius: 16px;
          padding: 24px;
          color: var(--mist, #e8eee9);
        }
        .lab-panel[hidden] {
          display: none;
        }
        .lab-panel-role {
          font-family: var(--sans, system-ui, sans-serif);
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--sage, #b0cbbc);
          margin: 0 0 12px;
        }
        .lab-panel-body {
          margin: 0;
          line-height: 1.55;
          font-size: 1rem;
        }
        @media (prefers-reduced-motion: reduce) {
          .lab-tab {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}