"use client";
import { useState, useEffect, useRef } from "react";

const TITLE_ID = "lab-pt-title";
const HEADER = "/lab/pricing-table/header.svg";

// Example illustrative tiers — showcase only, not offered for sale
const PLANS = [
  { name: "Seedling", price: "$9", perks: ["One active project", "Community support", "Weekly digests"] },
  {
    name: "Canopy",
    price: "$24",
    perks: ["Five active projects", "Priority email support", "Three team seats"],
    best: true,
  },
  { name: "Grove", price: "$49", perks: ["Unlimited projects", "Dedicated channel", "Export presets"] },
];

function HeaderArt() {
  const [ok, setOk] = useState(true);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setOk(false);
  }, []);
  if (!ok) {
    return <span data-art="fallback" aria-hidden="true" className="lab-pt-header-fb" />;
  }
  return (
    <img
      ref={ref}
      data-art="image"
      src={HEADER}
      width={720}
      height={160}
      alt=""
      className="lab-pt-header"
      onError={() => setOk(false)}
    />
  );
}

export default function PricingTable() {
  return (
    <section data-lab="pricing-table" aria-labelledby={TITLE_ID} className="lab-pt">
      <HeaderArt />
      <h2 id={TITLE_ID}>Plans that scale with you</h2>
      <ul className="lab-pt-grid">
        {PLANS.map((plan) => (
          <li
            key={plan.name}
            className={plan.best ? "lab-pt-tier lab-pt-tier--best" : "lab-pt-tier"}
            {...(plan.best ? { "data-best": "true" } : {})}
          >
            {plan.best ? <span className="lab-pt-badge">Popular</span> : null}
            <h3 className="lab-pt-name">{plan.name}</h3>
            <p className="lab-pt-price">
              <span className="lab-pt-amount">{plan.price}</span> per month
            </p>
            <ul className="lab-pt-list">
              {plan.perks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="lab-note">
        Example data: these plans are illustrative; the showcase sells nothing.
      </p>
      <style>{`
        .lab-pt { width: min(960px, 100%); margin: 8px auto 56px; padding: 0 4px; color: var(--mist); }
        .lab-pt-header { display: block; width: 100%; height: auto; aspect-ratio: 9 / 2; border-radius: 12px; margin-bottom: 20px; }
        .lab-pt-header-fb { display: block; width: 100%; aspect-ratio: 9 / 2; border-radius: 12px; margin-bottom: 20px; background: rgba(176, 203, 188, 0.12); }
        .lab-pt h2 { font-family: var(--serif); font-weight: 400; font-size: 30px; line-height: 1.15; margin: 0 0 24px; color: var(--mist); }
        .lab-pt-grid { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; padding: 0; margin: 0; }
        @media (max-width: 760px) { .lab-pt-grid { grid-template-columns: 1fr; } }
        .lab-pt-tier { position: relative; border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 24px; background: rgba(20, 32, 26, 0.35); }
        .lab-pt-tier--best { border-color: var(--sage); background: rgba(176, 203, 188, 0.1); box-shadow: 0 0 0 1px rgba(176, 203, 188, 0.35); }
        .lab-pt-badge { position: absolute; top: 16px; right: 16px; font-family: var(--sans); font-size: 11px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; padding: 6px 10px; border-radius: 999px; background: var(--sage); color: #121a16; }
        .lab-pt-name { font-family: var(--serif); font-weight: 400; font-size: 22px; margin: 0 0 8px; }
        .lab-pt-price { margin: 0 0 16px; color: var(--muted); }
        .lab-pt-amount { font-family: var(--serif); font-size: 32px; color: var(--mist); }
        .lab-pt-list { list-style: disc; padding-left: 1.15rem; margin: 0; display: grid; gap: 8px; color: var(--mist); }
        .lab-note { margin-top: 20px; font-size: 15px; line-height: 1.5; color: var(--muted); }
        @media (prefers-reduced-motion: reduce) { .lab-pt-tier { transition: none; } }
      `}</style>
    </section>
  );
}