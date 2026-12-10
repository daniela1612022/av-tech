"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-navy/95 shadow-lg shadow-navy/20 backdrop-blur" : "bg-navy"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <a href="#inicio" aria-label="ML Global Consultores, inicio">
          <Logo className="h-12 w-auto" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-paper/75 transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="rounded-full bg-brass px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-brass-soft"
          >
            Agenda un diagnóstico
          </a>
        </nav>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-md md:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-paper transition-transform ${
                open ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-5 bg-paper transition-transform ${
                open ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav id="menu-movil" className="border-t border-paper/10 px-6 pb-6 md:hidden" aria-label="Menú móvil">
          {[...navLinks, { label: "Contacto", href: "#contacto" }].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-paper/10 py-4 font-serif text-xl text-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
