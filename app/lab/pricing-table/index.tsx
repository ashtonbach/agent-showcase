"use client";
import { useEffect, useRef, useState } from "react";

/* Example plan prices — illustrative only, not live billing. */
const TIERS = [
  {
    name: "Starter",
    price: "$12",
    bullets: ["Up to 3 projects", "Email support", "5 GB storage"],
  },
  {
    name: "Growth",
    price: "$28",
    bullets: ["Unlimited projects", "Priority support", "50 GB storage"],
    best: true,
  },
  {
    name: "Studio",
    price: "$56",
    bullets: ["Team workspaces", "Phone support", "200 GB storage"],
  },
] as const;

const css = `
.lab-pricing-wrap { width: min(960px, 100%); margin: 8px auto 56px; }
.lab-pricing-header { display: block; width: 100%; height: auto; aspect-ratio: 9 / 2; border-radius: 12px; object-fit: cover; margin-bottom: 24px; }
.lab-pricing-fallback { display: block; width: 100%; aspect-ratio: 9 / 2; border-radius: 12px; background: rgba(176, 203, 188, 0.12); margin-bottom: 24px; }
.lab-pricing-title { font-family: var(--serif); font-weight: 400; font-size: 30px; line-height: 1.2; color: var(--mist); text-align: center; margin: 0 0 32px; }
.lab-pricing-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.lab-pricing-card { position: relative; border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 24px; background: rgba(18, 26, 22, 0.45); }
.lab-pricing-card[data-best="true"] { border-color: var(--sage); background: rgba(176, 203, 188, 0.08); box-shadow: 0 0 0 1px rgba(176, 203, 188, 0.35); }
.lab-pricing-badge { position: absolute; top: 16px; right: 16px; font-family: var(--sans); font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; font-size: 11px; padding: 6px 10px; border-radius: 999px; background: var(--sage); color: #121a16; }
.lab-pricing-name { font-family: var(--sans); font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; font-size: 12px; color: var(--sage); margin: 0 0 12px; }
.lab-pricing-price { margin: 0 0 20px; font-family: var(--serif); font-weight: 400; font-size: 36px; color: var(--mist); }
.lab-pricing-price span { font-family: var(--sans); font-size: 14px; font-weight: 400; letter-spacing: normal; text-transform: none; color: #e8eee9; margin-left: 6px; }
.lab-pricing-feats { margin: 0; padding: 0; list-style: none; }
.lab-pricing-feats li { position: relative; padding-left: 18px; margin-bottom: 10px; color: #e8eee9; font-size: 15px; line-height: 1.45; }
.lab-pricing-feats li::before { content: ""; position: absolute; left: 0; top: 0.55em; width: 6px; height: 6px; border-radius: 50%; background: var(--sage); }
.lab-pricing-note { margin: 28px 0 0; text-align: center; font-size: 14px; line-height: 1.5; color: #e8eee9; }
@media (max-width: 760px) { .lab-pricing-list { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .lab-pricing-card { transition: none; } }
`;

export default function PricingTable() {
  const titleId = "lab-pricing-heading";
  const imgRef = useRef<HTMLImageElement>(null);
  const [headerOk, setHeaderOk] = useState(true);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setHeaderOk(false);
  }, []);

  return (
    <section data-lab="pricing-table" aria-labelledby={titleId} className="lab-pricing-wrap">
      <style>{css}</style>
      {headerOk ? (
        <img
          ref={imgRef}
          data-art="image"
          className="lab-pricing-header"
          src="/lab/pricing-table/header.svg"
          width={720}
          height={160}
          alt=""
          onError={() => setHeaderOk(false)}
        />
      ) : (
        <span data-art="fallback" className="lab-pricing-fallback" aria-hidden="true" />
      )}
      <h2 id={titleId} className="lab-pricing-title">
        Choose your plan
      </h2>
      <ul className="lab-pricing-list">
        {TIERS.map((tier) => (
          <li
            key={tier.name}
            className="lab-pricing-card"
            {...("best" in tier ? { "data-best": "true" } : {})}
          >
            {"best" in tier ? <span className="lab-pricing-badge">Popular</span> : null}
            <p className="lab-pricing-name">{tier.name}</p>
            <p className="lab-pricing-price">
              {tier.price}
              <span>per month</span>
            </p>
            <ul className="lab-pricing-feats">
              {tier.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="lab-pricing-note">
        Example data: these plans are illustrative; the showcase sells nothing.
      </p>
    </section>
  );
}