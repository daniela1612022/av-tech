"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { OpenBookingButton } from "./BookingModal";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "Servicios", href: "/#servicios" },
  { label: "Metodología", href: "/#metodo" },
  { label: "La firma", href: "/#nosotras" },
  { label: "Preguntas", href: "/#faq" },
  { label: "Contacto", href: "/#contacto" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-navy/90 shadow-xl shadow-black/20 backdrop-blur-md"
          : "bg-gradient-to-b from-navy/80 to-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-all duration-300 sm:px-6 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link href="/#inicio" aria-label="ML Global Consultores, inicio" className="shrink-0">
          <Logo className={`w-auto transition-all duration-300 ${scrolled ? "h-10" : "h-12"}`} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative rounded-full px-4 py-2 text-sm text-white/80 transition-colors hover:text-white after:absolute after:inset-x-4 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-brass-soft after:transition-transform hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <span className="hidden sm:block">
            <OpenBookingButton className="btn btn-gold whitespace-nowrap px-5 py-2.5 text-sm">
              Agendar asesoría
            </OpenBookingButton>
          </span>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-white ring-1 ring-white/25 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-0.5 w-4 rounded bg-current transition-transform ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-4 rounded bg-current transition-transform ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-movil" className="rise px-5 pb-8 lg:hidden" aria-label="Menú móvil">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/10 py-4 text-lg text-white"
            >
              {link.label}
            </a>
          ))}
          <OpenBookingButton
            onClick={() => setOpen(false)}
            className="btn btn-gold mt-6 w-full py-3.5"
          >
            Agendar asesoría
          </OpenBookingButton>
        </nav>
      )}
    </header>
  );
}
