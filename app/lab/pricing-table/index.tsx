"use client";

import { useEffect, useRef, useState } from "react";

const PLANS = [
  { name: "Sprout", price: "12", bullets: ["1 project", "Email support", "5 GB storage"] },
  { name: "Grove", price: "29", bullets: ["10 projects", "Priority support", "50 GB storage"], best: true },
  { name: "Canopy", price: "79", bullets: ["Unlimited projects", "Dedicated support", "500 GB storage"] },
];

export default function PricingTable() {
  const imgRef = useRef<HTMLImageElement>(null);
  const [artOk, setArtOk] = useState(true);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) setArtOk(false);
  }, []);

  return (
    <section data-lab="pricing-table" aria-labelledby="lab-pricing-title">
      <style>{`
        [data-lab="pricing-table"] { width: min(960px, 100%); margin: 8px auto 56px; color: var(--mist, #f2efe6); }
        [data-lab="pricing-table"] .lab-header-art, [data-lab="pricing-table"] .lab-header-fb {
          display: block; width: 100%; aspect-ratio: 9 / 2; border-radius: 12px; margin: 0 0 20px;
        }
        [data-lab="pricing-table"] .lab-header-fb { background: rgba(176, 203, 188, 0.12); min-height: 80px; }
        [data-lab="pricing-table"] h2 {
          font-family: var(--serif); font-weight: 400; font-size: 30px; line-height: 1.2;
          margin: 0 0 28px; text-align: center;
        }
        [data-lab="pricing-table"] ul {
          list-style: none; margin: 0; padding: 0; display: grid; gap: 16px;
          grid-template-columns: repeat(3, 1fr);
        }
        @media (max-width: 760px) { [data-lab="pricing-table"] ul { grid-template-columns: 1fr; } }
        [data-lab="pricing-table"] li {
          border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 24px;
          background: rgba(18, 26, 22, 0.35); position: relative;
        }
        [data-lab="pricing-table"] li[data-best="true"] {
          border-color: var(--sage, #b0cbbc); background: rgba(176, 203, 188, 0.08);
          box-shadow: 0 0 0 1px rgba(176, 203, 188, 0.2);
        }
        [data-lab="pricing-table"] .lab-badge {
          position: absolute; top: 12px; right: 12px; font-family: var(--sans); font-size: 11px;
          font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; padding: 4px 10px;
          border-radius: 999px; background: var(--sage, #b0cbbc); color: #121a16;
        }
        [data-lab="pricing-table"] .lab-name { font-family: var(--serif); font-size: 22px; margin: 0 0 8px; }
        [data-lab="pricing-table"] .lab-price { font-size: 28px; margin: 0 0 16px; }
        [data-lab="pricing-table"] .lab-price span { font-size: 14px; opacity: 0.85; }
        [data-lab="pricing-table"] .lab-feats { margin: 0; padding: 0; list-style: none; }
        [data-lab="pricing-table"] .lab-feats li {
          border: none; border-radius: 0; padding: 6px 0 6px 18px; background: none; position: static;
          font-size: 15px; line-height: 1.45;
        }
        [data-lab="pricing-table"] .lab-feats li::before {
          content: "•"; color: var(--sage, #b0cbbc); position: absolute; left: 0;
        }
        [data-lab="pricing-table"] .lab-feats li { position: relative; }
        [data-lab="pricing-table"] .lab-note { margin: 24px 0 0; text-align: center; font-size: 14px; opacity: 0.9; }
        @media (prefers-reduced-motion: reduce) { [data-lab="pricing-table"] * { transition: none !important; } }
      `}</style>
      {artOk ? (
        <img
          ref={imgRef}
          data-art="image"
          src="/lab/pricing-table/header.svg"
          width={720}
          height={160}
          alt=""
          className="lab-header-art"
          onError={() => setArtOk(false)}
        />
      ) : (
        <span data-art="fallback" aria-hidden="true" className="lab-header-fb" />
      )}
      <h2 id="lab-pricing-title">Choose your plan</h2>
      <ul>
        {PLANS.map((p) => (
          <li key={p.name} {...(p.best ? { "data-best": "true" } : {})}>
            {p.best ? <span className="lab-badge">Popular</span> : null}
            <p className="lab-name">{p.name}</p>
            <p className="lab-price">
              ${p.price} <span>per month</span>
            </p>
            <ul className="lab-feats">
              {p.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="lab-note">
        Example data: these plans are illustrative; the showcase sells nothing.
      </p>
    </section>
  );
}