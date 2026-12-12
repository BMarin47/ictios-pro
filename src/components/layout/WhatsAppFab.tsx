import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/data/site";

export function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp (se abre en una pestaña nueva)"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-aqua-700 text-white shadow-[var(--shadow-pop)] ring-2 ring-white transition-transform hover:scale-105 hover:bg-brand-800"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
