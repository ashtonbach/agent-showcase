"use client";
import { useCallback, useEffect, useState } from "react";

const KEY = "ab-theme";

function syncTheme(light: boolean) {
  const root = document.documentElement;
  if (light) root.dataset.theme = "light";
  else delete root.dataset.theme;
  try {
    localStorage.setItem(KEY, light ? "light" : "dark");
  } catch {
    /* private mode */
  }
}

const css = `
html[data-theme="light"]{background:#E8EEE9}
html[data-theme="light"] body{color:#14201A}
html[data-theme="light"] body::before{background:#E8EEE9}
html[data-theme="light"] .demo-title{color:#14201A}
html[data-theme="light"] .brand{color:#14201A}
html[data-theme="light"] .nav-list a{color:#2F5A46}
html[data-theme="light"] .nav-list a:hover,html[data-theme="light"] .nav-list a:focus-visible,html[data-theme="light"] .nav-list a[aria-current="page"]{color:#14201A}
html[data-theme="light"] .nav-list a::after{background:#2F5A46}
html[data-theme="light"] .site-footer{color:#2F5A46;opacity:1}
html[data-theme="light"] .site-disclaimer{color:#2F5A46}
html[data-theme="light"] .skip-link{background:#E8EEE9;color:#14201A}
html[data-theme="light"] .brand-mark,html[data-theme="light"] .footer-mark-img{filter:brightness(0) saturate(100%) invert(22%) sepia(18%) saturate(900%) hue-rotate(100deg)}
html[data-theme="light"] .site-header.is-scrolled{background:rgba(232,238,233,.97)}
[data-lab="dark-mode"]{width:min(720px,100%);margin:8px auto 56px;color:var(--mist,#E8EEE9)}
[data-lab="dark-mode"] h2{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.25;margin:0 0 16px}
[data-lab="dark-mode"] .lab-card{border:1px solid rgba(176,203,188,.28);border-radius:16px;padding:24px}
[data-lab="dark-mode"] .lab-lead{margin:0 0 20px;line-height:1.55}
[data-lab="dark-mode"] .lab-toggle{display:inline-block;border:0;border-radius:999px;padding:12px 22px;font-family:var(--sans);font-weight:500;font-size:15px;cursor:pointer;background:var(--sage,#B0CBBC);color:#121A16}
html[data-theme="light"] [data-lab="dark-mode"]{color:#14201A}
html[data-theme="light"] [data-lab="dark-mode"] .lab-toggle{background:#2F5A46;color:#E8EEE9}
[data-lab="dark-mode"] .lab-toggle:focus-visible{outline:2px solid var(--sage);outline-offset:3px}
html[data-theme="light"] [data-lab="dark-mode"] .lab-toggle:focus-visible{outline-color:#2F5A46}
@media(prefers-reduced-motion:reduce){[data-lab="dark-mode"] .lab-toggle{transition:none}}
`;

export default function DarkModeLab() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    let light = false;
    try {
      light = localStorage.getItem(KEY) === "light";
    } catch {
      light = false;
    }
    setDark(!light);
    syncTheme(light);
  }, []);

  const onToggle = useCallback(() => {
    setDark((wasDark) => {
      const nextDark = !wasDark;
      syncTheme(!nextDark);
      return nextDark;
    });
  }, []);

  return (
    <section data-lab="dark-mode" aria-labelledby="lab-dm-title">
      <style>{css}</style>
      <h2 id="lab-dm-title">Dark mode toggle</h2>
      <div className="lab-card">
        <p className="lab-lead">
          Switch between Forest Mist (dark) and a light background. Your choice is remembered after reload.
        </p>
        <button type="button" className="lab-toggle" aria-pressed={dark} onClick={onToggle}>
          {dark ? "Switch to light theme" : "Switch to dark theme"}
        </button>
      </div>
    </section>
  );
}