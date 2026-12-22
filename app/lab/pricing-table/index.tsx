"use client";
import { useEffect, useRef, useState } from "react";

const TIERS = [
  { name: "Starter", price: "12", feats: ["1 seat", "5 active projects", "Community access"] },
  { name: "Studio", price: "39", best: true, feats: ["5 seats", "Unlimited projects", "Priority support"] },
  { name: "Agency", price: "79", feats: ["15 seats", "Client workspaces", "Dedicated onboarding"] },
];

export default function LabPricingTable() {
  const imgRef = useRef<HTMLImageElement>(null);
  const [artOk, setArtOk] = useState(true);

  useEffect(() => {
    const el = imgRef.current;
    if (el?.complete && el.naturalWidth === 0) setArtOk(false);
  }, []);

  return (
    <section data-lab="pricing-table" aria-labelledby="lab-pricing-title">
      <h2 id="lab-pricing-title">Pricing</h2>
      {artOk ? (
        <img
          ref={imgRef}
          data-art="image"
          src="/lab/pricing-table/header.svg"
          width={720}
          height={160}
          alt=""
          className="lab-hero"
          onError={() => setArtOk(false)}
        />
      ) : (
        <span data-art="fallback" aria-hidden="true" className="lab-hero-fb" />
      )}
      <ul className="lab-grid">
        {TIERS.map((t) => (
          <li key={t.name} className={t.best ? "lab-card lab-card--best" : "lab-card"} {...(t.best ? { "data-best": "true" } : {})}>
            {t.best ? <span className="lab-badge">Popular</span> : null}
            <h3 className="lab-name">{t.name}</h3>
            <p className="lab-price">
              <span className="lab-amt">${t.price}</span> per month
            </p>
            <ul className="lab-feats">
              {t.feats.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="lab-note">Example data: these plans are illustrative; the showcase sells nothing.</p>
      <style>{`
.lab-grid{width:min(960px,100%);margin:8px auto 0;padding:0;list-style:none;display:grid;gap:16px;grid-template-columns:repeat(3,1fr)}
@media(max-width:760px){.lab-grid{grid-template-columns:1fr}}
.lab-hero{display:block;width:100%;max-width:min(720px,100%);aspect-ratio:9/2;border-radius:12px;margin:0 auto 20px}
.lab-hero-fb{display:block;width:100%;max-width:min(720px,100%);aspect-ratio:9/2;border-radius:12px;margin:0 auto 20px;background:rgba(176,203,188,.12)}
.lab-card{position:relative;border:1px solid rgba(176,203,188,.28);border-radius:16px;padding:24px;background:rgba(18,26,22,.35)}
.lab-card--best{border-color:var(--sage);background:rgba(176,203,188,.12);box-shadow:0 0 0 1px rgba(176,203,188,.35)}
.lab-badge{display:inline-block;font-family:var(--sans);font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:#14201A;background:var(--sage);padding:4px 10px;border-radius:999px;margin-bottom:12px}
.lab-name{font-family:var(--serif);font-weight:400;font-size:22px;margin:0 0 8px;color:var(--mist)}
.lab-price{margin:0 0 16px;color:var(--mist);font-family:var(--sans);font-size:14px}
.lab-amt{font-family:var(--serif);font-size:32px;color:var(--sage)}
.lab-feats{margin:0;padding:0 0 0 18px;color:var(--mist);font-family:var(--sans);font-size:14px;line-height:1.5}
.lab-feats li{margin:6px 0}
.lab-note{max-width:min(720px,100%);margin:24px auto 0;font-family:var(--sans);font-size:14px;color:var(--mist);line-height:1.5}
@media(prefers-reduced-motion:reduce){.lab-card{transition:none}}
`}</style>
    </section>
  );
}