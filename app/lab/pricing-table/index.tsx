"use client";
import { useEffect, useRef, useState } from "react";

/* Example plan prices — illustrative only; disclosed in lab-note below */
const plans = [
  { name: "Starter", price: 9, bullets: ["Up to 3 projects", "Community support", "1 GB storage"] },
  { name: "Professional", price: 29, bullets: ["Unlimited projects", "Priority email", "50 GB storage"], best: true },
  { name: "Enterprise", price: 49, bullets: ["Dedicated manager", "SSO & audit logs", "500 GB storage"] },
];

export default function Lab() {
  const imgRef = useRef<HTMLImageElement>(null);
  const [artOk, setArtOk] = useState(true);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setArtOk(false);
  }, []);

  return (
    <section data-lab="pricing-table" aria-labelledby="pricing-title">
      <style>{`
        [data-lab="pricing-table"] { width: min(960px, 100%); margin: 8px auto 56px; padding: 0 16px; box-sizing: border-box; }
        [data-lab="pricing-table"] > h2 { font-family: var(--serif); font-weight: 400; font-size: 30px; margin: 0 0 20px; color: var(--mist); }
        .lab-art { display: block; width: 100%; aspect-ratio: 9 / 2; border-radius: 12px; object-fit: cover; margin: 0 0 20px; }
        .lab-art-fb { display: block; width: 100%; aspect-ratio: 9 / 2; border-radius: 12px; margin: 0 0 20px; background: rgba(176, 203, 188, 0.12); }
        .lab-tiers { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        @media (max-width: 760px) { .lab-tiers { grid-template-columns: 1fr; } }
        .lab-tier { position: relative; border: 1px solid rgba(176, 203, 188, 0.28); border-radius: 16px; padding: 24px; color: var(--mist); }
        .lab-tier[data-best="true"] { border-color: var(--sage); background: rgba(176, 203, 188, 0.1); }
        .lab-badge { position: absolute; top: 12px; right: 12px; font-family: var(--sans); font-size: 11px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: var(--sage); color: #121a16; }
        .lab-tier h3 { margin: 0 0 8px; font-family: var(--serif); font-weight: 400; font-size: 22px; }
        .lab-price { margin: 0 0 16px; font-size: 28px; }
        .lab-price small { font-size: 14px; opacity: 0.85; }
        .lab-feats { margin: 0; padding: 0; list-style: none; }
        .lab-feats li { padding: 6px 0 6px 18px; position: relative; font-size: 15px; }
        .lab-feats li::before { content: "•"; position: absolute; left: 0; color: var(--sage); }
        .lab-note { margin: 20px 0 0; font-size: 14px; color: var(--mist); opacity: 0.9; }
      `}</style>
      {artOk ? (
        <img ref={imgRef} data-art="image" className="lab-art" src="/lab/pricing-table/header.svg" width={720} height={160} alt="" onError={() => setArtOk(false)} onLoad={() => setArtOk(true)} />
      ) : (
        <span data-art="fallback" className="lab-art-fb" aria-hidden="true" />
      )}
      <h2 id="pricing-title">Pricing</h2>
      <ul className="lab-tiers">
        {plans.map((p) => (
          <li key={p.name} className="lab-tier" {...(p.best ? { "data-best": "true" } : {})}>
            {p.best ? <span className="lab-badge">Popular</span> : null}
            <h3>{p.name}</h3>
            <p className="lab-price">${p.price} <small>per month</small></p>
            <ul className="lab-feats">
              {p.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="lab-note">Example data: these plans are illustrative; the showcase sells nothing.</p>
    </section>
  );
}