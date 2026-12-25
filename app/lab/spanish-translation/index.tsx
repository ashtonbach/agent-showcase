"use client";

import { useCallback, useState } from "react";
import enUS from "../../../messages/en-US.json";
import esES from "../../../messages/es-ES.json";

type Locale = "en-US" | "es-ES";
type Catalog = Record<string, string>;

const catalogs: Record<Locale, Catalog> = { "en-US": enUS, "es-ES": esES };

function broadcastLocale(locale: Locale) {
  const bag = catalogs[locale];
  document.documentElement.lang = locale;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (key && typeof bag[key] === "string") node.textContent = bag[key];
  });
}

export default function LabSpanishTranslation() {
  const [active, setActive] = useState<Locale>("en-US");
  const strings = catalogs[active];
  const titleId = "lab-spanish-translation-heading";

  const select = useCallback((locale: Locale) => {
    setActive(locale);
    broadcastLocale(locale);
  }, []);

  return (
    <section
      data-lab="spanish-translation"
      aria-labelledby={titleId}
      className="lab-spanish-translation"
    >
      <style>{`
        .lab-spanish-translation {
          width: min(720px, 100%);
          margin: 8px auto 56px;
          color: var(--mist, #f2efe6);
        }
        .lab-spanish-translation h2 {
          font-family: var(--serif);
          font-weight: 400;
          font-size: 30px;
          line-height: 1.25;
          margin: 0 0 16px;
        }
        .lab-spanish-translation p {
          margin: 0 0 14px;
          line-height: 1.55;
        }
        .lab-lang-group {
          display: inline-flex;
          gap: 0;
          margin-top: 20px;
          border-radius: 999px;
          overflow: hidden;
        }
        .lab-lang-group button {
          font-family: var(--sans);
          font-size: 14px;
          line-height: 1;
          padding: 10px 18px;
          cursor: pointer;
          border: 1px solid var(--sage);
          background: transparent;
          color: var(--mist, #e8eee9);
          transition: background-color 0.15s ease, color 0.15s ease;
        }
        .lab-lang-group button:first-child {
          border-radius: 999px 0 0 999px;
        }
        .lab-lang-group button:last-child {
          border-radius: 0 999px 999px 0;
          margin-left: -1px;
        }
        .lab-lang-group button[aria-pressed="true"] {
          background: var(--sage);
          color: #14201a;
        }
        .lab-lang-group button[aria-pressed="false"]:hover {
          background: rgba(176, 203, 188, 0.12);
        }
        @media (prefers-reduced-motion: reduce) {
          .lab-lang-group button { transition: none; }
        }
      `}</style>
      <h2 id={titleId} data-i18n="lab.spanish-translation.heading">
        {strings["lab.spanish-translation.heading"]}
      </h2>
      <p data-i18n="lab.spanish-translation.p1">{strings["lab.spanish-translation.p1"]}</p>
      <p data-i18n="lab.spanish-translation.p2">{strings["lab.spanish-translation.p2"]}</p>
      <div className="lab-lang-group" role="group" aria-label="Language">
        <button
          type="button"
          data-locale="en-US"
          aria-pressed={active === "en-US" ? "true" : "false"}
          onClick={() => select("en-US")}
        >
          English
        </button>
        <button
          type="button"
          data-locale="es-ES"
          aria-pressed={active === "es-ES" ? "true" : "false"}
          onClick={() => select("es-ES")}
        >
          Español
        </button>
      </div>
    </section>
  );
}