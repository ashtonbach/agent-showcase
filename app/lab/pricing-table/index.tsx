"use client";

import { useEffect, useId, useRef, useState } from "react";

/* Example price points for layout only; not sold on this site. */
const TIERS = [
  {
    name: "Seedling",
    price: 12,
    bullets: ["One active project", "Community forum access", "Monthly usage summary"],
  },
  {
    name: "Canopy",
    price: 29,
    bullets: ["Five active projects", "Priority email support", "Three collaborator seats"],
  },
  {
    name: "Grove",
    price: 59,
    bullets: ["Unlimited projects", "Dedicated success liaison", "Exportable audit history"],
  },
] as const;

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
      className="lab-pt-header"
      src="/lab/pricing-table/header.svg"
      width={720}
      height={160}
      alt=""
      onError={() => setOk(false)}
    />
  );
}

export default function PricingTable() {
  const titleId = useId().replace(/:/g, "");
  return (
    <section data-lab="pricing-table" aria-labelledby={titleId} className="lab-pt">
      <HeaderArt />
      <h2 id={titleId}>Plans for every grove</h2>
      <ul className="lab-pt-tiers">
        {TIERS.map((tier, i) => (
          <li
            key={tier.name}
            className={i === 1 ? "lab-pt-card lab-pt-card--best" : "lab-pt-card"}
            {...(i === 1 ? { "data-best": "true" } : {})}
          >
            {i === 1 ? <span className="lab-pt-badge">Popular</span> : null}
            <h3 className="lab-pt-name">{tier.name}</h3>
            <p className="lab-pt-price">
              <span className="lab-pt-amount">${tier.price}</span> per month
            </p>
            <ul className="lab-pt-list">
              {tier.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="lab-note">
        Example data: these plans are illustrative; the showcase sells nothing.
      </p>
      <style>{`
        .lab-pt { width: min(960px, 100%); margin: 8px auto 56px; color: var(--mist, #f2efe6); }
        .lab-pt-header, .lab-pt-header-fb { display: block; width: 100%; aspect-ratio: 9 / 2; border-radius: 12px; margin: 0 0 20px; }
        .lab-pt-header { height: auto; object-fit: cover; }
        .lab-pt-header-fb { background: rgba(176, 203, 188, 0.18); min-height: 80px; }
        .lab-pt h2 { font-family: var(--serif); font-weight: 400; font-size: 30px; margin: 0 0 24px; }
        .lab-pt-tiers { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        .lab-pt-card { position: relative; margin: 0; padding: 24px; border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; background: rgba(18, 26, 22, 0.35); }
        .lab-pt-card--best { border-color: var(--sage, #b0cbbc); background: rgba(176, 203, 188, 0.12); box-shadow: 0 0 0 1px rgba(176, 203, 188, 0.35); }
        .lab-pt-badge { position: absolute; top: 16px; right: 16px; font-family: var(--sans); font-weight: 500; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; padding: 6px 10px; border-radius: 999px; background: var(--sage, #b0cbbc); color: #121a16; }
        .lab-pt-name { margin: 0 0 8px; font-family: var(--serif); font-weight: 400; font-size: 22px; }
        .lab-pt-price { margin: 0 0 16px; font-size: 15px; color: #e8eee9; }
        .lab-pt-amount { font-size: 28px; font-family: var(--serif); color: var(--mist, #f2efe6); }
        .lab-pt-list { margin: 0; padding-left: 18px; color: #e8eee9; font-size: 14px; line-height: 1.5; }
        .lab-pt-list li { margin: 0 0 6px; }
        .lab-note { margin: 24px 0 0; font-size: 14px; color: #e8eee9; }
        @media (max-width: 760px) { .lab-pt-tiers { grid-template-columns: 1fr; } }
        @media (prefers-reduced-motion: reduce) { .lab-pt-card { transition: none; } }
      `}</style>
    </section>
  );
}