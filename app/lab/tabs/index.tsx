"use client";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

const STEPS = [
  {
    title: "Design",
    body: "Hazel shapes the section in Forest Mist: layout, type, and any artwork slots, all scoped to the lab component.",
  },
  {
    title: "Build",
    body: "Alder writes the feature from the spec in app/lab, wires the page slot, and ships through the gate on the run branch.",
  },
  {
    title: "Review & QA",
    body: "Rowan reviews the diff and previews; Cedar runs QA checks. The operator's kit merges after the gate and review pass.",
  },
] as const;

export default function Tabs() {
  const base = useId().replace(/:/g, "");
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    tabRefs.current[index]?.focus();
  }, [index]);

  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      setIndex((i) =>
        e.key === "ArrowRight"
          ? (i + 1) % STEPS.length
          : (i - 1 + STEPS.length) % STEPS.length
      );
    },
    []
  );

  const select = (i: number) => setIndex(i);

  return (
    <section data-lab="tabs" aria-labelledby={`${base}-heading`} className="lab-wrap">
      <h2 id={`${base}-heading`} className="lab-title">
        How the showcase team works
      </h2>
      <div className="lab-card">
        <div
          role="tablist"
          aria-label="Showcase workflow steps"
          className="lab-tablist"
          onKeyDown={onKeyDown}
        >
          {STEPS.map((step, i) => {
            const selected = i === index;
            const tabId = `${base}-tab-${i}`;
            const panelId = `${base}-panel-${i}`;
            return (
              <button
                key={tabId}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={tabId}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                className={selected ? "lab-tab lab-tab-on" : "lab-tab"}
                onClick={() => select(i)}
              >
                <span className="lab-tab-step">Step {i + 1}</span>
                {step.title}
              </button>
            );
          })}
        </div>
        {STEPS.map((step, i) => {
          const tabId = `${base}-tab-${i}`;
          const panelId = `${base}-panel-${i}`;
          const selected = i === index;
          return (
            <div
              key={panelId}
              role="tabpanel"
              id={panelId}
              aria-labelledby={tabId}
              hidden={!selected}
              className="lab-panel"
            >
              <p className="lab-panel-text">{step.body}</p>
            </div>
          );
        })}
      </div>
      <style>{`
        .lab-wrap { width: min(720px, 100%); margin: 8px auto 56px; color: var(--mist, #f2efe6); }
        .lab-title { font-family: var(--serif); font-weight: 400; font-size: 1.875rem; line-height: 1.2; margin: 0 0 20px; }
        .lab-card {
          border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 24px;
          background: rgba(18, 26, 22, 0.35);
        }
        .lab-tablist { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
        .lab-tab {
          font-family: var(--sans); font-size: 0.95rem; font-weight: 500; color: #e8eee9;
          background: transparent; border: 1px solid rgba(176, 203, 188, 0.35); border-radius: 10px;
          padding: 10px 14px; cursor: pointer; text-align: left;
        }
        .lab-tab:focus-visible { outline: 2px solid var(--sage); outline-offset: 2px; }
        .lab-tab-on { border-color: var(--sage); background: rgba(176, 203, 188, 0.12); }
        .lab-tab-step {
          display: block; font-size: 0.65rem; letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--sage); margin-bottom: 4px;
        }
        .lab-panel-text { margin: 0; line-height: 1.55; color: #e8eee9; font-size: 1rem; }
        @media (prefers-reduced-motion: reduce) {
          .lab-tab { transition: none; }
        }
      `}</style>
    </section>
  );
}