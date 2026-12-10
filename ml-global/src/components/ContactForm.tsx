"use client";

import { useState } from "react";
import { contact, serviceGroups, whatsappLink } from "@/content/site";

const interests = [
  ...serviceGroups.map((group) => group.title),
  "Consultoría para empresas y entidades financieras",
  "Aún no lo sé, quiero un diagnóstico",
];

const fieldClass =
  "mt-2 w-full rounded-xl border border-transparent bg-paper px-4 py-3.5 outline-none transition focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/15";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const hasWhatsapp = contact.whatsapp.length > 0;
  const hasEmail = contact.email.length > 0;

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `Hola, soy ${data.get("nombre")}${data.get("empresa") ? ` de ${data.get("empresa")}` : ""}.`,
      `Me interesa: ${data.get("interes")}.`,
      String(data.get("mensaje") ?? ""),
    ]
      .filter(Boolean)
      .join("\n");

    const href = hasWhatsapp
      ? whatsappLink(message)
      : `mailto:${contact.email}?subject=${encodeURIComponent("Solicitud de diagnóstico")}&body=${encodeURIComponent(message)}`;
    window.open(href, "_blank", "noopener");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-8 shadow-xl shadow-navy/5 ring-1 ring-black/5 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Nombre
          <input name="nombre" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="block text-sm font-medium">
          Empresa <span className="font-normal text-ink-soft">(opcional)</span>
          <input name="empresa" autoComplete="organization" className={fieldClass} />
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium">
        ¿En qué te podemos ayudar?
        <select name="interes" className={fieldClass} defaultValue={interests.at(-1)}>
          {interests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
      </label>
      <label className="mt-5 block text-sm font-medium">
        Cuéntanos tu situación
        <textarea name="mensaje" rows={4} className={fieldClass} />
      </label>

      <button
        type="submit"
        disabled={!hasWhatsapp && !hasEmail}
        className="mt-7 w-full rounded-full bg-navy px-7 py-4 font-semibold text-paper transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-50"
      >
        {hasWhatsapp ? "Enviar por WhatsApp" : "Enviar por correo"}
      </button>

      <p className="mt-4 text-center text-sm text-ink-soft" aria-live="polite">
        {sent
          ? "Abrimos tu mensaje en una nueva ventana: solo falta enviarlo."
          : hasWhatsapp || hasEmail
            ? [contact.whatsappDisplay && `WhatsApp ${contact.whatsappDisplay}`, contact.email]
                .filter(Boolean)
                .join(" · ")
            : "Canales de contacto próximamente."}
      </p>
    </form>
  );
}
