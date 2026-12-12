"use client";

import { useEffect, useState } from "react";
import enUS from "../../../messages/en-US.json";
import esES from "../../../messages/es-ES.json";

type Locale = "en-US" | "es-ES";

const catalogs: Record<Locale, Record<string, string>> = {
  "en-US": enUS,
  "es-ES": esES,
};

function applyLocale(locale: Locale) {
  const messages = catalogs[locale];
  document.documentElement.lang = locale;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (key && messages[key]) node.textContent = messages[key];
  });
}

const headingId = "lab-spanish-translation-title";

export default function Lab() {
  const [locale, setLocale] = useState<Locale>("en-US");
  const copy = catalogs[locale];

  useEffect(() => {
    applyLocale(locale);
  }, [locale]);

  return (
    <section
      data-lab="spanish-translation"
      aria-labelledby={headingId}
      className="lab-spanish-root"
    >
      <h2
        id={headingId}
        data-i18n="lab.spanish-translation.heading"
        className="lab-spanish-h2"
      >
        {copy["lab.spanish-translation.heading"]}
      </h2>
      <p data-i18n="lab.spanish-translation.p1" className="lab-spanish-p">
        {copy["lab.spanish-translation.p1"]}
      </p>
      <p data-i18n="lab.spanish-translation.p2" className="lab-spanish-p">
        {copy["lab.spanish-translation.p2"]}
      </p>
      <div className="lab-spanish-switch" role="group" aria-label="Language">
        <button
          type="button"
          data-locale="en-US"
          aria-pressed={locale === "en-US"}
          className={
            locale === "en-US"
              ? "lab-spanish-seg lab-spanish-seg-on"
              : "lab-spanish-seg"
          }
          onClick={() => setLocale("en-US")}
        >
          English
        </button>
        <button
          type="button"
          data-locale="es-ES"
          aria-pressed={locale === "es-ES"}
          className={
            locale === "es-ES"
              ? "lab-spanish-seg lab-spanish-seg-on"
              : "lab-spanish-seg"
          }
          onClick={() => setLocale("es-ES")}
        >
          Español
        </button>
      </div>
      <style>{`
        .lab-spanish-root {
          width: min(720px, 100%);
          margin: 8px auto 56px;
        }
        .lab-spanish-h2 {
          font-family: var(--serif);
          font-weight: 400;
          font-size: 30px;
          color: var(--mist);
          margin: 0 0 16px;
        }
        .lab-spanish-p {
          color: #e8eee9;
          margin: 0 0 14px;
          line-height: 1.55;
        }
        .lab-spanish-switch {
          display: flex;
          margin-top: 22px;
          max-width: 280px;
        }
        .lab-spanish-seg {
          flex: 1;
          padding: 10px 14px;
          font-family: var(--sans);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          border: 1px solid var(--sage);
          background: transparent;
          color: #e8eee9;
        }
        .lab-spanish-seg:first-child {
          border-radius: 8px 0 0 8px;
          border-right-width: 0;
        }
        .lab-spanish-seg:last-child {
          border-radius: 0 8px 8px 0;
        }
        .lab-spanish-seg-on {
          background: var(--sage);
          color: #14201a;
        }
        .lab-spanish-seg-on:last-child {
          border-left-width: 1px;
        }
        @media (prefers-reduced-motion: reduce) {
          .lab-spanish-seg { transition: none; }
        }
      `}</style>
    </section>
  );
}