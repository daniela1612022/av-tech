"use client";

import { useState } from "react";
import { contact, serviceGroups, whatsappLink } from "@/content/site";
import { ArrowIcon } from "./Icons";

const interests = [
  "Diagnóstico Flash",
  ...serviceGroups.map((group) => group.title),
  "Línea especializada para entidades financieras",
  "Asesoría financiera personal",
];

const field =
  "mt-1.5 w-full rounded-xl border border-fg/10 bg-page px-4 py-3.5 text-fg outline-none transition placeholder:text-fg-muted/60 focus:border-brass focus:ring-4 focus:ring-brass/15";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `Buen día. Mi nombre es ${data.get("nombre")}${data.get("empresa") ? `, de ${data.get("empresa")}` : ""}.`,
      `Área de interés: ${data.get("interes")}.`,
      `Correo: ${data.get("correo")}${data.get("telefono") ? ` · Teléfono: ${data.get("telefono")}` : ""}`,
      String(data.get("mensaje") ?? ""),
    ]
      .filter(Boolean)
      .join("\n");

    const href = contact.whatsapp
      ? whatsappLink(message)
      : `mailto:${contact.email}?subject=${encodeURIComponent("Solicitud de información")}&body=${encodeURIComponent(message)}`;
    window.gtag?.("event", "generate_lead", { form: "contacto" });
    window.open(href, "_blank", "noopener");
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl bg-surface p-6 shadow-xl shadow-navy/5 ring-1 ring-fg/10 sm:p-8 md:p-10"
    >
      <h3 className="text-xl font-bold">Solicitud de información</h3>
      <p className="mt-1 text-sm text-fg-muted">
        Complete el formulario y nuestro equipo se pondrá en contacto con usted.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Nombre completo
          <input name="nombre" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Empresa <span className="font-normal text-fg-muted">(opcional)</span>
          <input name="empresa" autoComplete="organization" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Correo electrónico
          <input name="correo" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Teléfono <span className="font-normal text-fg-muted">(opcional)</span>
          <input name="telefono" type="tel" autoComplete="tel" className={field} />
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium">
        Área de interés
        <select name="interes" className={field} defaultValue={interests[0]}>
          {interests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
      </label>
      <label className="mt-4 block text-sm font-medium">
        Describa brevemente su necesidad
        <textarea name="mensaje" rows={4} className={field} />
      </label>
      <label className="mt-5 flex items-start gap-3 text-sm text-fg-muted">
        <input type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-[var(--brass)]" />
        <span>
          Autorizo a ML Global Consultores S.A.S. el tratamiento de mis datos personales conforme a
          la{" "}
          <a
            href="/politica-de-datos/"
            target="_blank"
            className="font-semibold text-accent underline"
          >
            Política de Tratamiento de Datos
          </a>{" "}
          (Ley 1581 de 2012).
        </span>
      </label>

      <button type="submit" className="btn btn-gold mt-7 w-full px-7 py-4">
        {contact.whatsapp ? "Enviar por WhatsApp" : "Enviar solicitud"}
        <ArrowIcon className="btn-arrow size-5" />
      </button>

      <p className="mt-4 text-center text-sm text-fg-muted" aria-live="polite">
        {sent
          ? `Abrimos su ${contact.whatsapp ? "WhatsApp" : "correo"} con el mensaje listo: solo falta enviarlo.`
          : `Se enviará a ${contact.email}`}
      </p>
    </form>
  );
}
