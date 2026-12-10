"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { contact, serviceGroups, whatsappLink } from "@/content/site";
import { ArrowIcon, CheckIcon, CloseIcon } from "./Icons";

// Agendamiento de asesorías. Sin backend: arma la solicitud con la fecha y la
// hora elegidas y la envía por WhatsApp (si hay número) o por correo. Si la
// firma crea un enlace de agenda (Google Calendar, Calendly), ponerlo en
// `bookingUrl` y se mostrará como opción directa.
export const bookingUrl = "";

const OPEN_EVENT = "ml:open-booking";

export function openBooking(topic?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: topic }));
}

export function OpenBookingButton({
  className,
  children,
  topic,
  onClick,
}: {
  className?: string;
  children: React.ReactNode;
  topic?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        openBooking(topic);
      }}
    >
      {children}
    </button>
  );
}

const topics = [
  "Diagnóstico Flash",
  ...serviceGroups.map((g) => g.title),
  "Línea especializada para entidades financieras",
  "Asesoría financiera personal",
];

const modes = ["Videollamada", "Llamada telefónica", "Reunión presencial en Bogotá"];
const slots = ["8:00", "9:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"];

function nextBusinessDays(count: number) {
  const days: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) days.push(new Date(d));
  }
  return days;
}

const dayFmt = new Intl.DateTimeFormat("es-CO", { weekday: "short" });
const numFmt = new Intl.DateTimeFormat("es-CO", { day: "numeric" });
const monthFmt = new Intl.DateTimeFormat("es-CO", { month: "short" });
const longFmt = new Intl.DateTimeFormat("es-CO", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

const field =
  "mt-1.5 w-full rounded-xl border border-fg/10 bg-page px-4 py-3 text-fg outline-none transition placeholder:text-fg-muted/60 focus:border-brass focus:ring-4 focus:ring-brass/15";

export function BookingModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState(topics[0]);
  const [mode, setMode] = useState(modes[0]);
  const [day, setDay] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const days = useMemo(() => nextBusinessDays(10), []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<string | undefined>).detail;
      if (detail && topics.includes(detail)) setTopic(detail);
      setStep(1);
      setSent(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      "Solicitud de asesoría — ML Global Consultores",
      `Servicio: ${topic}`,
      `Modalidad: ${mode}`,
      `Fecha propuesta: ${day ? longFmt.format(day) : ""} a las ${slot}`,
      `Nombre: ${data.get("nombre")}`,
      data.get("empresa") ? `Empresa: ${data.get("empresa")}` : "",
      `Correo: ${data.get("correo")}`,
      `Teléfono: ${data.get("telefono")}`,
      data.get("mensaje") ? `Comentarios: ${data.get("mensaje")}` : "",
    ].filter(Boolean);
    const text = lines.join("\n");
    const href = contact.whatsapp
      ? whatsappLink(text)
      : `mailto:${contact.email}?subject=${encodeURIComponent(`Solicitud de asesoría: ${topic}`)}&body=${encodeURIComponent(text)}`;
    window.gtag?.("event", "generate_lead", { form: "agendamiento", topic });
    window.open(href, "_blank", "noopener");
    setSent(true);
  }

  const chip = (active: boolean) =>
    `rounded-xl px-3 py-2.5 text-sm font-medium ring-1 transition ${
      active
        ? "bg-navy text-white ring-navy dark:bg-brass dark:text-navy dark:ring-brass"
        : "bg-surface text-fg ring-fg/10 hover:ring-brass"
    }`;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Cerrar"
        className="absolute inset-0 bg-navy/70 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />
      <div
        ref={dialog}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="rise relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-surface text-fg shadow-2xl outline-none sm:rounded-3xl"
      >
        <div className="on-dark flex items-start justify-between gap-4 bg-navy px-6 py-5 text-white sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
              Paso {sent ? 3 : step} de 3
            </p>
            <h2 id="booking-title" className="mt-1 text-xl font-bold sm:text-2xl">
              Agende su asesoría
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-white/20 hover:bg-white/10"
            aria-label="Cerrar agendamiento"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="h-1 bg-navy">
          <div
            className="h-full bg-gradient-to-r from-brass to-brass-soft transition-all duration-500"
            style={{ width: `${((sent ? 3 : step) / 3) * 100}%` }}
          />
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          {sent ? (
            <div className="py-8 text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-brass/15 text-accent">
                <CheckIcon className="size-8" />
              </span>
              <h3 className="mt-5 text-2xl font-bold">Solicitud preparada</h3>
              <p className="mx-auto mt-3 max-w-md text-fg-muted">
                Abrimos su {contact.whatsapp ? "WhatsApp" : "correo"} con los datos de la reunión.
                Envíe el mensaje y nuestro equipo confirmará la cita.
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn btn-dark mt-8 px-7 py-3"
              >
                Entendido
              </button>
            </div>
          ) : step === 1 ? (
            <div className="space-y-7">
              <fieldset>
                <legend className="text-sm font-semibold">¿Sobre qué tema desea conversar?</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {topics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`${chip(topic === t)} text-left`}
                      onClick={() => setTopic(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-sm font-semibold">Modalidad</legend>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {modes.map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={chip(mode === m)}
                      onClick={() => setMode(m)}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="flex justify-end">
                <button type="button" onClick={() => setStep(2)} className="btn btn-gold px-7 py-3">
                  Elegir fecha <ArrowIcon className="btn-arrow size-4" />
                </button>
              </div>
            </div>
          ) : step === 2 ? (
            <div className="space-y-7">
              <fieldset>
                <legend className="text-sm font-semibold">Fecha</legend>
                <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-2">
                  {days.map((d) => {
                    const active = day?.getTime() === d.getTime();
                    return (
                      <button
                        key={d.toISOString()}
                        type="button"
                        onClick={() => setDay(d)}
                        className={`${chip(active)} flex w-16 shrink-0 flex-col items-center py-3`}
                      >
                        <span className="text-xs uppercase opacity-70">{dayFmt.format(d)}</span>
                        <span className="text-xl font-bold">{numFmt.format(d)}</span>
                        <span className="text-xs opacity-70">{monthFmt.format(d)}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-sm font-semibold">Hora (hora de Colombia)</legend>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {slots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={chip(slot === s)}
                      onClick={() => setSlot(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-sm font-semibold text-fg-muted hover:text-fg"
                >
                  Atrás
                </button>
                <button
                  type="button"
                  disabled={!day || !slot}
                  onClick={() => setStep(3)}
                  className="btn btn-gold px-7 py-3 disabled:pointer-events-none disabled:opacity-40"
                >
                  Continuar <ArrowIcon className="btn-arrow size-4" />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <p className="rounded-2xl bg-page px-4 py-3 text-sm text-fg-muted">
                <strong className="text-fg">{topic}</strong> · {mode} · {day && longFmt.format(day)}
                , {slot}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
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
                  <input
                    name="correo"
                    type="email"
                    required
                    autoComplete="email"
                    className={field}
                  />
                </label>
                <label className="block text-sm font-medium">
                  Teléfono
                  <input name="telefono" type="tel" required autoComplete="tel" className={field} />
                </label>
              </div>
              <label className="block text-sm font-medium">
                Comentarios <span className="font-normal text-fg-muted">(opcional)</span>
                <textarea name="mensaje" rows={3} className={field} />
              </label>
              <label className="flex items-start gap-3 text-sm text-fg-muted">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 size-4 shrink-0 accent-[var(--brass)]"
                />
                <span>
                  Autorizo el tratamiento de mis datos personales conforme a la{" "}
                  <a
                    href="/politica-de-datos/"
                    target="_blank"
                    className="font-semibold text-accent underline"
                  >
                    Política de Tratamiento de Datos
                  </a>
                  .
                </span>
              </label>
              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-sm font-semibold text-fg-muted hover:text-fg"
                >
                  Atrás
                </button>
                <button type="submit" className="btn btn-gold px-7 py-3">
                  Solicitar cita <ArrowIcon className="btn-arrow size-4" />
                </button>
              </div>
              {bookingUrl && (
                <p className="pt-2 text-center text-sm text-fg-muted">
                  ¿Prefiere reservar directamente?{" "}
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent underline"
                  >
                    Abrir agenda en línea
                  </a>
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
