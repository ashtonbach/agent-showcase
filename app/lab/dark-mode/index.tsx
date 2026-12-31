"use client";

import { useEffect, useId, useState } from "react";

const KEY = "ab-theme";

function syncTheme(light: boolean) {
  const r = document.documentElement;
  if (light) r.dataset.theme = "light";
  else delete r.dataset.theme;
  try {
    localStorage.setItem(KEY, light ? "light" : "dark");
  } catch {
    /* ignore */
  }
}

export default function DarkModeToggle() {
  const titleId = useId();
  const [dark, setDark] = useState(true);

  useEffect(() => {
    let light = false;
    try {
      light = localStorage.getItem(KEY) === "light";
    } catch {
      /* ignore */
    }
    setDark(!light);
    syncTheme(light);
  }, []);

  const onToggle = () => {
    const nextDark = !dark;
    setDark(nextDark);
    syncTheme(!nextDark);
  };

  return (
    <section data-lab="dark-mode" aria-labelledby={titleId} className="lab-root">
      <h2 id={titleId} className="lab-h2">
        Theme control
      </h2>
      <div className="lab-card">
        <p className="lab-copy">
          Flip the whole AshtonBach shell between Forest (dark) and Mist (light). The setting is stored in your browser.
        </p>
        <button type="button" className="lab-toggle" aria-pressed={dark} onClick={onToggle}>
          {dark ? "Switch to light theme" : "Switch to dark theme"}
        </button>
      </div>
      <style>{`
        .lab-root{width:min(720px,100%);margin:8px auto 56px;color:var(--mist)}
        .lab-h2{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.2;margin:0 0 16px}
        .lab-card{border:1px solid rgba(176,203,188,.28);border-radius:16px;padding:24px;background:rgba(18,26,22,.35)}
        .lab-copy{margin:0 0 20px;line-height:1.55;max-width:52ch}
        .lab-toggle{border:0;border-radius:999px;padding:12px 22px;font-family:var(--sans);font-size:15px;font-weight:500;cursor:pointer;background:var(--sage);color:#14201A;line-height:1.2}
        .lab-toggle:focus-visible{outline:2px solid var(--sage);outline-offset:3px}
        @media (prefers-reduced-motion:reduce){.lab-toggle{transition:none}}
        html[data-theme=light]{background:#E8EEE9}
        html[data-theme=light] body{color:#14201A}
        html[data-theme=light] body::before{background:linear-gradient(180deg,#E8EEE9 0%,#dce5df 100%)}
        html[data-theme=light] .demo-title,html[data-theme=light] .brand{color:#14201A}
        html[data-theme=light] .nav-list a,html[data-theme=light] .label,html[data-theme=light] .site-footer{color:#2F5A46}
        html[data-theme=light] .nav-list a:hover,html[data-theme=light] .nav-list a:focus-visible{color:#14201A}
        html[data-theme=light] .site-disclaimer{color:#2F5A46;opacity:1}
        html[data-theme=light] .skip-link:focus{background:#E8EEE9;color:#14201A}
        html[data-theme=light] main.page [data-lab]{border-top-color:rgba(47,90,70,.22)}
        html[data-theme=light] [data-lab=dark-mode]{color:#14201A}
        html[data-theme=light] .lab-card{border-color:rgba(47,90,70,.28);background:rgba(255,255,255,.55)}
        html[data-theme=light] .lab-toggle{background:#2F5A46;color:#E8EEE9}
        html[data-theme=light] .lab-toggle:focus-visible{outline-color:#2F5A46}
        html[data-theme=light] .brand-mark,html[data-theme=light] .footer-mark-img{filter:brightness(0) saturate(100%) invert(22%) sepia(18%) saturate(900%) hue-rotate(100deg)}
        @media (max-width:640px){html[data-theme=light] .site-header.is-scrolled{background:rgba(232,238,233,.97)}}
      `}</style>
    </section>
  );
}