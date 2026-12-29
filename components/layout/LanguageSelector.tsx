"use client";
import { Globe } from "lucide-react";

import { useState, useRef, useEffect } from "react";
import { languages } from "./languages";
export function LanguageSelector() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function close(e: Event) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          root.current?.querySelector("button")?.focus();
        }
      }}
    >
      <button
        data-slot="button"
        className="button button--sm button--ghost not-prose min-w-max gap-2 tracking-normal transition-all duration-75 ease-in-out rounded-full active:scale-[0.97] data-pressed:scale-[0.97] h-9 px-3 hover:text-ink [--button-bg-hover:var(--color-hover-row)] [--button-bg-pressed:var(--color-selected-fill)] text-muted data-hovered:text-foreground -ml-3 shrink-0 text-sm font-normal data-hovered:bg-transparent sm:ml-0"
        type="button"
        tabIndex={0}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        aria-label="Change language, currently English"
      >
        <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
        English
      </button>
      {open && (
        <div className="language-menu menu-links" role="menu">
          {languages.map((locale) => (
            <a
              key={locale.code}
              lang={locale.code}
              href={locale.code === "en" ? "/sign-pdf" : "#offline-language"}
              role="menuitem"
              onClick={() => setOpen(false)}
            >
              {locale.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
