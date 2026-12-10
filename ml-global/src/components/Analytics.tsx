"use client";

import { useEffect, useSyncExternalStore } from "react";
import { site } from "@/content/site";

// Google Analytics 4. Solo se carga si hay un ID configurado y el visitante
// eligió "Aceptar" en el aviso de cookies.
function subscribe(callback: () => void) {
  window.addEventListener("ml:cookie-consent", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("ml:cookie-consent", callback);
    window.removeEventListener("storage", callback);
  };
}

function accepted() {
  try {
    const raw = localStorage.getItem("cookie-consent");
    return raw ? (JSON.parse(raw) as { choice: string }).choice === "all" : false;
  } catch {
    return false;
  }
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function Analytics() {
  const ok = useSyncExternalStore(subscribe, accepted, () => false);
  const id = site.gaId;

  useEffect(() => {
    if (!id || !ok || window.gtag) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", id, { anonymize_ip: true });

    // Mide los clics de contacto como conversiones.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.href;
      if (href.includes("wa.me")) window.gtag?.("event", "contact_whatsapp");
      else if (href.startsWith("mailto:")) window.gtag?.("event", "contact_email");
      else if (href.startsWith("tel:")) window.gtag?.("event", "contact_phone");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [id, ok]);

  return null;
}
