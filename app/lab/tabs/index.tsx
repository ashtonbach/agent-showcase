"use client";

import { useCallback, useId, useRef, useState, type KeyboardEvent } from "react";

const STEPS = [
  { tab: "Plan", title: "Coordinator sets scope", body: "One lab feature, shared gate rules, and a single PR the kit opens after Alder ships." },
  { tab: "Build", title: "Hazel and Alder parallel", body: "Design lands in Forest Mist while Alder codes the accessible lab section and runs SHIP." },
  { tab: "Ship", title: "Rowan, Cedar, merge", body: "Review and QA sign off on layout and behavior; automerge lands the branch when checks pass." },
];

const css = `.lab-w{width:min(720px,100%);margin:8px auto 56px}.lab-c{border:1px solid rgba(176,203,188,.28);border-radius:16px;padding:24px;color:var(--mist,#f2efe6)}.lab-h2{font-family:var(--serif);font-weight:400;font-size:30px;margin:0 0 18px}.lab-list{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.lab-t{font:500 12px/1 var(--sans);letter-spacing:.16em;text-transform:uppercase;padding:10px 14px;border-radius:999px;border:1px solid rgba(176,203,188,.28);background:0;color:var(--mist,#e8eee9);cursor:pointer}.lab-t[aria-selected=true]{background:var(--sage);color:#121a16;border-color:var(--sage)}.lab-t:focus-visible{outline:2px solid var(--sage);outline-offset:2px}.lab-p{margin:0}.lab-p[hidden]{display:none}.lab-k{font:500 11px/1.3 var(--sans);letter-spacing:.16em;text-transform:uppercase;color:var(--sage);margin:0 0 8px}.lab-st{font-family:var(--serif);font-weight:400;font-size:22px;margin:0 0 8px}.lab-b{margin:0;line-height:1.55}@media(prefers-reduced-motion:reduce){.lab-t{transition:none}}`;

export default function TabsLab() {
  const [sel, setSel] = useState(0);
  const hid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const pick = useCallback((i: number, f: boolean) => {
    const n = ((i % 3) + 3) % 3;
    setSel(n);
    if (f) refs.current[n]?.focus();
  }, []);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      pick(sel + 1, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      pick(sel - 1, true);
    }
  };
  return (
    <section data-lab="tabs" aria-labelledby={hid} className="lab-w">
      <style>{css}</style>
      <div className="lab-c">
        <h2 id={hid} className="lab-h2">How the showcase team works</h2>
        <div role="tablist" aria-label="Showcase workflow" className="lab-list" onKeyDown={onKey}>
          {STEPS.map((s, i) => {
            const tid = `${hid}-t${i}`;
            const pid = `${hid}-p${i}`;
            const on = sel === i;
            return (
              <button key={tid} type="button" role="tab" id={tid} ref={(el) => { refs.current[i] = el; }} aria-selected={on} aria-controls={pid} tabIndex={on ? 0 : -1} className="lab-t" onClick={() => pick(i, true)}>{s.tab}</button>
            );
          })}
        </div>
        {STEPS.map((s, i) => {
          const tid = `${hid}-t${i}`;
          const pid = `${hid}-p${i}`;
          return (
            <div key={pid} role="tabpanel" id={pid} aria-labelledby={tid} hidden={sel !== i} className="lab-p">
              <p className="lab-k">{s.tab}</p>
              <h3 className="lab-st">{s.title}</h3>
              <p className="lab-b">{s.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}