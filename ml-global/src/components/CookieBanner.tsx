"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { CookieIcon } from "./Icons";

const KEY = "cookie-consent";
const CHANGE = "ml:cookie-consent";
const OPEN = "ml:open-cookies";

export type CookieChoice = "all" | "essential";

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE, callback);
    window.removeEventListener("storage", callback);
  };
}

function readChoice(): string {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as { choice: string }).choice : "";
  } catch {
    return "";
  }
}

/** Abre de nuevo la ventana de preferencias (p. ej. desde el pie de página). */
export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN));
}

export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookiePreferences} className={className}>
      Preferencias de cookies
    </button>
  );
}

export function CookieBanner() {
  // "ssr" en el servidor: no se muestra nada hasta conocer la elección guardada.
  const choice = useSyncExternalStore(subscribe, readChoice, () => "ssr");
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const onOpen = () => setReopened(true);
    window.addEventListener(OPEN, onOpen);
    return () => window.removeEventListener(OPEN, onOpen);
  }, []);

  const visible = choice !== "ssr" && (choice === "" || reopened);
  if (!visible) return null;

  function save(value: CookieChoice) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ choice: value, date: new Date().toISOString() }));
    } catch {}
    setReopened(false);
    window.dispatchEvent(new Event(CHANGE));
  }

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-labelledby="cookie-title"
      className="cookie-pop fixed inset-x-3 bottom-3 z-[90] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[25rem]"
    >
      <div className="on-dark relative overflow-hidden rounded-3xl bg-navy/95 p-6 text-white shadow-2xl shadow-black/40 ring-1 ring-brass/30 backdrop-blur-xl">
        <div aria-hidden className="absolute -right-12 -top-12 size-36 rounded-full bg-brass/25 blur-2xl" />
        <div className="relative flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/5 text-brass-soft ring-1 ring-white/10">
            <CookieIcon className="size-6" />
          </span>
          <div>
            <h2 id="cookie-title" className="font-semibold">
              Su privacidad es prioridad
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/70">
              Utilizamos únicamente almacenamiento esencial para recordar su preferencia de tema y
              esta elección. No empleamos cookies publicitarias ni de rastreo.{" "}
              <Link href="/cookies/" className="font-semibold text-brass-soft underline underline-offset-2">
                Ver política
              </Link>
            </p>
          </div>
        </div>
        <div className="relative mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => save("essential")}
            className="btn btn-glass justify-center px-4 py-2.5 text-sm"
          >
            Solo esenciales
          </button>
          <button
            type="button"
            onClick={() => save("all")}
            className="btn btn-gold justify-center px-4 py-2.5 text-sm"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
