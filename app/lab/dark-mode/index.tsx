"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "ab-theme";

function syncTheme(dark: boolean) {
  const el = document.documentElement;
  if (dark) el.removeAttribute("data-theme");
  else el.dataset.theme = "light";
}

const css = `
html[data-theme="light"]{background:#E8EEE9;--forest:#E8EEE9;--mist:#14201A;--sage:#2F5A46;--header-line:rgba(47,90,70,.22);--line:rgba(47,90,70,.2)}
html[data-theme="light"] body{color:#14201A}
html[data-theme="light"] body::before{opacity:0}
html[data-theme="light"] .demo-title{color:#14201A}
html[data-theme="light"] .brand{color:#14201A}
html[data-theme="light"] .nav-list a{color:#2F5A46}
html[data-theme="light"] .nav-list a:hover,html[data-theme="light"] .nav-list a:focus-visible{color:#14201A}
html[data-theme="light"] .site-footer{color:#2F5A46;opacity:1}
html[data-theme="light"] .site-disclaimer{color:#2F5A46}
html[data-theme="light"] .brand-mark,html[data-theme="light"] .footer-mark-img{filter:brightness(0) saturate(100%) invert(22%) sepia(18%) saturate(900%) hue-rotate(100deg)}
html[data-theme="light"] .site-header.is-scrolled{background:rgba(232,238,233,.97)}
[data-lab="dark-mode"]{width:min(720px,100%);margin:8px auto 56px;color:var(--mist)}
[data-lab="dark-mode"] h2{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.2;margin:0 0 20px;color:var(--mist)}
.lab-dm-card{border:1px solid rgba(176,203,188,.28);border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:16px;align-items:flex-start}
html[data-theme="light"] [data-lab="dark-mode"] .lab-dm-card{border-color:rgba(47,90,70,.25)}
.lab-dm-text{margin:0;font-size:17px;line-height:1.55;max-width:52ch}
.lab-dm-btn{margin:0;border:0;border-radius:999px;padding:12px 22px;font-family:var(--sans);font-size:15px;font-weight:500;line-height:1.2;cursor:pointer;background:var(--sage);color:#14201A}
html[data-theme="light"] .lab-dm-btn{background:#2F5A46;color:#E8EEE9}
.lab-dm-btn:focus-visible{outline:2px solid var(--sage);outline-offset:3px}
@media (prefers-reduced-motion:reduce){.lab-dm-btn{transition:none}}
`;

export default function LabDarkMode() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    const isDark = saved !== "light";
    setDark(isDark);
    syncTheme(isDark);
  }, []);

  const onToggle = useCallback(() => {
    setDark((was) => {
      const next = !was;
      syncTheme(next);
      localStorage.setItem(KEY, next ? "dark" : "light");
      return next;
    });
  }, []);

  return (
    <section data-lab="dark-mode" aria-labelledby="lab-dm-h">
      <style>{css}</style>
      <h2 id="lab-dm-h">Theme</h2>
      <div className="lab-dm-card">
        <p className="lab-dm-text">
          Switch the whole AshtonBach page between the default forest look and a light mist palette. Your choice is saved in this browser.
        </p>
        <button type="button" className="lab-dm-btn" aria-pressed={dark} onClick={onToggle}>
          {dark ? "Switch to light mode" : "Switch to dark mode"}
        </button>
      </div>
    </section>
  );
}