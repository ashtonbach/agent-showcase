"use client";

import { useEffect, useRef, useState } from "react";

const PLANS = [
  {
    name: "Starter",
    price: "9",
    bullets: ["Up to 3 projects", "Community support", "1 GB storage"],
  },
  {
    name: "Growth",
    price: "29",
    bullets: ["Unlimited projects", "Priority email", "50 GB storage"],
    best: true,
  },
  {
    name: "Enterprise",
    price: "99",
    bullets: ["SSO and audit logs", "Dedicated support", "500 GB storage"],
  },
];

export default function LabPricingTable() {
  const titleId = "lab-pricing-table-title";
  const imgRef = useRef<HTMLImageElement>(null);
  const [headerOk, setHeaderOk] = useState(true);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setHeaderOk(false);
  }, []);

  const css = `
.lab-pricing { width: min(960px, 100%); margin: 8px auto 56px; padding: 0 16px; }
.lab-pricing__art { display: block; width: 100%; aspect-ratio: 9 / 2; border-radius: 12px; object-fit: cover; margin-bottom: 20px; }
.lab-pricing__art-fb { display: block; width: 100%; aspect-ratio: 9 / 2; border-radius: 12px; background: rgba(176, 203, 188, 0.12); margin-bottom: 20px; }
.lab-pricing__title { font-family: var(--serif); font-weight: 400; font-size: 30px; line-height: 1.25; color: var(--mist, #f2efe6); margin: 0 0 24px; text-align: center; }
.lab-pricing__grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.lab-pricing__card { border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 24px; background: rgba(18, 26, 22, 0.35); position: relative; }
.lab-pricing__card[data-best="true"] { border-color: var(--sage, #b0cbbc); background: rgba(176, 203, 188, 0.1); box-shadow: 0 0 0 1px rgba(176, 203, 188, 0.35); }
.lab-pricing__badge { position: absolute; top: 12px; right: 12px; font-family: var(--sans); font-size: 11px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; color: #121a16; background: var(--sage, #b0cbbc); padding: 4px 10px; border-radius: 999px; }
.lab-pricing__name { font-family: var(--sans); font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; font-size: 12px; color: var(--sage, #b0cbbc); margin: 0 0 12px; }
.lab-pricing__price { margin: 0 0 16px; font-family: var(--serif); font-weight: 400; font-size: 28px; color: var(--mist, #f2efe6); }
.lab-pricing__price span { font-size: 15px; color: #e8eee9; font-family: var(--sans); }
.lab-pricing__list { margin: 0; padding: 0 0 0 18px; color: #e8eee9; font-family: var(--sans); font-size: 14px; line-height: 1.5; }
.lab-pricing__list li { margin-bottom: 6px; }
.lab-pricing__note { margin: 24px 0 0; text-align: center; font-size: 13px; color: #e8eee9; font-family: var(--sans); }
@media (max-width: 760px) { .lab-pricing__grid { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .lab-pricing__card { transition: none; } }
`;

  return (
    <section data-lab="pricing-table" aria-labelledby={titleId} className="lab-pricing">
      <style>{css}</style>
      {headerOk ? (
        <img
          ref={imgRef}
          data-art="image"
          className="lab-pricing__art"
          src="/lab/pricing-table/header.svg"
          width={720}
          height={160}
          alt=""
          onError={() => setHeaderOk(false)}
        />
      ) : (
        <span data-art="fallback" className="lab-pricing__art-fb" aria-hidden="true" />
      )}
      <h2 id={titleId} className="lab-pricing__title">
        Choose a plan
      </h2>
      <ul className="lab-pricing__grid">
        {PLANS.map((plan) => (
          <li
            key={plan.name}
            className="lab-pricing__card"
            {...(plan.best ? { "data-best": "true" } : {})}
          >
            {plan.best ? <span className="lab-pricing__badge">Popular</span> : null}
            <p className="lab-pricing__name">{plan.name}</p>
            <p className="lab-pricing__price">
              ${plan.price} <span>per month</span>
            </p>
            <ul className="lab-pricing__list">
              {plan.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="lab-pricing__note">
        Example data: these plans are illustrative; the showcase sells nothing.
      </p>
    </section>
  );
}