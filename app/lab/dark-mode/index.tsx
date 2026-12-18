"use client";
import { useCallback, useEffect, useReducer } from "react";

const STORE = "ab-theme";
type Mode = "forest" | "mist";

type State = { mode: Mode };
type Action = { type: "set"; mode: Mode };

function reducer(_: State, action: Action): State {
  return action.type === "set" ? { mode: action.mode } : _;
}

const sheet = [
  "html[data-theme=light]{background:#E8EEE9}",
  "html[data-theme=light] body{color:#14201A}",
  "html[data-theme=light] body::before{background:#E8EEE9}",
  "html[data-theme=light] .demo-title{color:#14201A}",
  "html[data-theme=light] .brand{color:#14201A}",
  "html[data-theme=light] .nav-list a{color:#2F5A46}",
  "html[data-theme=light] .nav-list a:hover,html[data-theme=light] .nav-list a:focus-visible{color:#14201A}",
  "html[data-theme=light] .nav-list a::after{background:#2F5A46}",
  "html[data-theme=light] .site-footer,html[data-theme=light] .site-disclaimer{color:#2F5A46;opacity:1}",
  "html[data-theme=light] .skip-link{background:#E8EEE9;color:#14201A}",
  "html[data-theme=light] .site-header.is-scrolled{background:rgba(232,238,233,.97)}",
  '[data-lab="dark-mode"]{width:min(720px,100%);margin:8px auto 56px;color:var(--mist,#E8EEE9)}',
  '[data-lab="dark-mode"] h2{font-family:var(--serif);font-weight:400;font-size:30px;margin:0 0 18px}',
  '[data-lab="dark-mode"] .lab-panel{border:1px solid rgba(176,203,188,.28);border-radius:16px;padding:24px}',
  '[data-lab="dark-mode"] .lab-body{margin:0 0 18px;line-height:1.55}',
  '[data-lab="dark-mode"] .lab-phase{border:0;border-radius:999px;padding:12px 24px;font:500 15px/1 var(--sans);cursor:pointer;background:var(--sage,#B0CBBC);color:#121A16}',
  "html[data-theme=light] [data-lab=dark-mode]{color:#14201A}",
  "html[data-theme=light] [data-lab=dark-mode] .lab-phase{background:#2F5A46;color:#E8EEE9}",
  '[data-lab="dark-mode"] .lab-phase:focus-visible{outline:2px solid var(--sage);outline-offset:3px}',
  "html[data-theme=light] [data-lab=dark-mode] .lab-phase:focus-visible{outline-color:#2F5A46}",
  "@media(prefers-reduced-motion:reduce){[data-lab=dark-mode] .lab-phase{transition:none}}",
].join("");

const originals = new WeakMap<HTMLImageElement, string>();
const tinted = new WeakMap<HTMLImageElement, string>();

function rasterizeMark(node: HTMLImageElement): string | undefined {
  const w = node.naturalWidth;
  const h = node.naturalHeight;
  if (!w || !h) return undefined;
  const pad = document.createElement("canvas");
  pad.width = w;
  pad.height = h;
  const ctx = pad.getContext("2d");
  if (!ctx) return undefined;
  ctx.drawImage(node, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h);
  const d = pixels.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 24) continue;
    const lum = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
    if (lum > 145) {
      d[i] = 47;
      d[i + 1] = 90;
      d[i + 2] = 70;
    } else if (lum > 70) {
      d[i] = 20;
      d[i + 1] = 32;
      d[i + 2] = 26;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  return pad.toDataURL("image/png");
}

function refreshMarks(mist: boolean) {
  document.querySelectorAll<HTMLImageElement>(".brand-mark, .footer-mark-img").forEach((node) => {
    if (!originals.has(node)) originals.set(node, node.getAttribute("src") || node.src);
    if (!mist) {
      node.src = originals.get(node)!;
      return;
    }
    let url = tinted.get(node);
    if (!url) {
      url = rasterizeMark(node);
      if (url) tinted.set(node, url);
    }
    if (url) node.src = url;
  });
}

function commitMode(mode: Mode) {
  const root = document.documentElement;
  if (mode === "mist") root.dataset.theme = "light";
  else delete root.dataset.theme;
  refreshMarks(mode === "mist");
  try {
    localStorage.setItem(STORE, mode === "mist" ? "light" : "dark");
  } catch {
    /* storage blocked */
  }
}

export default function Lab() {
  const [{ mode }, dispatch] = useReducer(reducer, { mode: "forest" });
  const dark = mode === "forest";

  useEffect(() => {
    let picked: Mode = "forest";
    try {
      picked = localStorage.getItem(STORE) === "light" ? "mist" : "forest";
    } catch {
      picked = "forest";
    }
    dispatch({ type: "set", mode: picked });
    commitMode(picked);
  }, []);

  const flip = useCallback(() => {
    const nxt: Mode = mode === "forest" ? "mist" : "forest";
    commitMode(nxt);
    dispatch({ type: "set", mode: nxt });
  }, [mode]);

  const label = dark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <section data-lab="dark-mode" aria-labelledby="dm-heading">
      <style>{sheet}</style>
      <h2 id="dm-heading">Dark mode toggle</h2>
      <div className="lab-panel">
        <p className="lab-body">
          Pick Forest Mist (dark page chrome) or a light Mist palette. The site remembers your choice across reloads.
        </p>
        <button type="button" className="lab-phase" aria-pressed={dark} onClick={flip}>
          {label}
        </button>
      </div>
    </section>
  );
}