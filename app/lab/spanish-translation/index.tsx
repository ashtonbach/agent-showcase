"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import en from "../../../messages/en-US.json";
import es from "../../../messages/es-ES.json";

type Locale = "en-US" | "es-ES";

const catalogs: Record<Locale, Record<string, string>> = {
  "en-US": en as Record<string, string>,
  "es-ES": es as Record<string, string>,
};

function syncPageLocale(locale: Locale) {
  document.documentElement.lang = locale;
  const messages = catalogs[locale];
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (!key) return;
    const text = messages[key];
    if (typeof text === "string" && text.length) node.textContent = text;
  });
}

const HEADING_ID = "lab-spanish-translation-heading";

export default function Lab() {
  const [locale, setLocale] = useState<Locale>("en-US");
  const msg = catalogs[locale];

  useLayoutEffect(() => {
    syncPageLocale(locale);
  }, [locale]);

  const choose = useCallback((next: Locale) => {
    setLocale(next);
  }, []);

  return (
    <section
      data-lab="spanish-translation"
      aria-labelledby={HEADING_ID}
      className="lab-spanish"
    >
      <style>{`
        .lab-spanish {
          width: min(720px, 100%);
          margin: 8px auto 56px;
          color: var(--mist, #f2efe6);
        }
        .lab-spanish h2 {
          font-family: var(--serif);
          font-weight: 400;
          font-size: 30px;
          line-height: 1.25;
          margin: 0 0 16px;
          color: var(--mist, #f2efe6);
        }
        .lab-spanish p {
          margin: 0 0 14px;
          line-height: 1.55;
          color: #e8eee9;
        }
        .lab-spanish .lab-lang {
          display: inline-flex;
          margin-top: 20px;
          border-radius: 999px;
          overflow: hidden;
        }
        .lab-spanish .lab-lang button {
          font-family: var(--sans);
          font-size: 14px;
          font-weight: 500;
          padding: 10px 20px;
          cursor: pointer;
          border: 1px solid var(--sage);
          background: transparent;
          color: var(--mist, #f2efe6);
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .lab-spanish .lab-lang button[aria-pressed="true"] {
          background: var(--sage);
          color: #14201a;
          border-color: var(--sage);
        }
        .lab-spanish .lab-lang button[aria-pressed="false"] {
          background: transparent;
          color: var(--mist, #f2efe6);
          border-color: var(--sage);
        }
        @media (prefers-reduced-motion: reduce) {
          .lab-spanish .lab-lang button {
            transition: none;
          }
        }
      `}</style>
      <h2 id={HEADING_ID} data-i18n="lab.spanish-translation.heading">
        {msg["lab.spanish-translation.heading"]}
      </h2>
      <p data-i18n="lab.spanish-translation.p1">{msg["lab.spanish-translation.p1"]}</p>
      <p data-i18n="lab.spanish-translation.p2">{msg["lab.spanish-translation.p2"]}</p>
      <div className="lab-lang" role="group" aria-label="Language">
        <button
          type="button"
          data-locale="en-US"
          aria-pressed={locale === "en-US" ? "true" : "false"}
          onClick={() => choose("en-US")}
        >
          English
        </button>
        <button
          type="button"
          data-locale="es-ES"
          aria-pressed={locale === "es-ES" ? "true" : "false"}
          onClick={() => choose("es-ES")}
        >
          Español
        </button>
      </div>
    </section>
  );
}