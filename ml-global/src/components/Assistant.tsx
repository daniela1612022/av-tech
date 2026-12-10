"use client";

import { useEffect, useRef, useState } from "react";
import { contact, faqs, whatsappLink } from "@/content/site";
import { ChatIcon, CloseIcon, SendIcon } from "./Icons";

// Asistente de preguntas frecuentes. No usa IA: busca la respuesta por
// palabras clave en `faqs` y, si no la encuentra, ofrece escribirle al equipo.

type Message = { from: "bot" | "user"; text: string; handoff?: string };

export const OPEN_ASSISTANT_EVENT = "ml:open-assistant";

const greeting: Message = {
  from: "bot",
  text: "¡Hola! Soy el asistente de ML Global. Elige una pregunta o escríbeme la tuya.",
};

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function findAnswer(question: string) {
  const q = normalize(question);
  let best: { score: number; answer: string } | null = null;
  for (const faq of faqs) {
    const score = faq.keywords.reduce((sum, k) => (q.includes(normalize(k)) ? sum + 1 : sum), 0);
    if (score > 0 && (!best || score > best.score)) best = { score, answer: faq.answer };
  }
  return best?.answer ?? null;
}

function handoffLink(question: string) {
  const text = `Hola, tengo una pregunta: ${question}`;
  if (contact.whatsapp) return whatsappLink(text);
  return `mailto:${contact.email}?subject=${encodeURIComponent("Pregunta desde la web")}&body=${encodeURIComponent(text)}`;
}

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_ASSISTANT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;
    const answer = findAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { from: "user", text: trimmed },
      answer
        ? { from: "bot", text: answer }
        : {
            from: "bot",
            text: "Esa pregunta la responde mejor nuestro equipo. Envíala y te contestamos personalmente.",
            handoff: handoffLink(trimmed),
          },
    ]);
    setInput("");
  }

  const asked = new Set(messages.filter((m) => m.from === "user").map((m) => m.text));
  const suggestions = faqs.filter((f) => !asked.has(f.question)).slice(0, 4);

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {open && (
        <section
          role="dialog"
          aria-label="Asistente de ML Global"
          className="rise flex h-[min(34rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl shadow-navy/30 ring-1 ring-black/5"
        >
          <header className="flex items-center gap-3 bg-navy px-5 py-4 text-white">
            <span className="grid size-10 place-items-center rounded-full bg-brass/20 text-brass-soft">
              <ChatIcon className="size-5" />
            </span>
            <div className="flex-1">
              <p className="font-semibold">Asistente ML Global</p>
              <p className="text-xs text-white/60">Respuestas al instante</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-9 place-items-center rounded-full hover:bg-white/10"
              aria-label="Cerrar asistente"
            >
              <CloseIcon />
            </button>
          </header>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto bg-paper px-4 py-5"
            aria-live="polite"
          >
            {messages.map((message, i) => (
              <div key={i} className={message.from === "user" ? "flex justify-end" : "flex"}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    message.from === "user"
                      ? "rounded-br-md bg-navy text-white"
                      : "rounded-bl-md bg-white text-ink shadow-sm"
                  }`}
                >
                  {message.text}
                  {message.handoff && (
                    <a
                      href={message.handoff}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 block rounded-full bg-brass px-4 py-2 text-center text-xs font-semibold text-navy"
                    >
                      {contact.whatsapp ? "Enviar por WhatsApp" : "Enviar por correo"}
                    </a>
                  )}
                </div>
              </div>
            ))}
            {suggestions.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((faq) => (
                  <button
                    key={faq.question}
                    type="button"
                    onClick={() => ask(faq.question)}
                    className="rounded-full border border-navy/15 bg-white px-3 py-1.5 text-left text-xs text-ink transition hover:border-brass hover:text-navy"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-2 border-t border-black/5 p-3"
          >
            <label htmlFor="assistant-input" className="sr-only">
              Escribe tu pregunta
            </label>
            <input
              id="assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu pregunta…"
              className="min-w-0 flex-1 rounded-full bg-paper px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brass/50"
            />
            <button
              type="submit"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-navy text-white transition hover:bg-navy-light"
              aria-label="Enviar pregunta"
            >
              <SendIcon className="size-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Cerrar asistente" : "Abrir asistente de preguntas"}
        className={`flex items-center gap-2 rounded-full bg-navy p-4 text-white sm:py-3.5 sm:pl-4 sm:pr-5 shadow-xl shadow-navy/30 ring-1 ring-brass/40 transition hover:bg-navy-light ${
          open ? "" : "pulse-ring"
        }`}
      >
        {open ? <CloseIcon /> : <ChatIcon className="size-5 text-brass-soft" />}
        <span className="hidden text-sm font-semibold sm:inline">
          {open ? "Cerrar" : "¿Tienes preguntas?"}
        </span>
      </button>
    </div>
  );
}
