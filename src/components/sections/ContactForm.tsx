"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { CONTACT_SERVICE_OPTIONS } from "@/data/services";
import { CONTACT_INFO, WHATSAPP_URL } from "@/data/site";

interface FormValues {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}
type FieldName = keyof FormValues;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const INITIAL: FormValues = {
  nombre: "",
  empresa: "",
  email: "",
  telefono: "",
  servicio: CONTACT_SERVICE_OPTIONS[0].value,
  mensaje: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: FormValues): Errors {
  const e: Errors = {};
  if (v.nombre.trim().length < 3) e.nombre = "Ingrese su nombre completo.";
  if (!v.email.trim()) e.email = "Ingrese su correo electrónico.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Revise el correo: debe tener el formato nombre@empresa.com.";
  if (v.telefono.trim() && v.telefono.replace(/\D/g, "").length < 6)
    e.telefono = "Ingrese un teléfono válido, con código de área.";
  if (v.mensaje.trim().length < 10) e.mensaje = "Cuéntenos brevemente qué necesita (mínimo 10 caracteres).";
  return e;
}

/**
 * Entrega de la consulta. Primero intenta el envío por Formspree a través de
 * /api/contacto (activo cuando existe la variable de entorno FORMSPREE_URL en
 * el servidor). Si no está configurada, arma el mensaje en el programa de
 * correo de la persona (mailto).
 */
async function deliver(v: FormValues): Promise<"sent" | "mailto"> {
  let res: Response | null = null;
  try {
    res = await fetch("/api/contacto", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(v),
    });
  } catch {
    res = null; // sin conexión con el servidor: se usa el correo
  }
  if (res?.ok) return "sent";
  if (res && res.status !== 501) throw new Error("No se pudo enviar");

  const subject = `Solicitud de presupuesto: ${v.servicio}`;
  const body = [
    `Nombre: ${v.nombre.trim()}`,
    `Empresa u organismo: ${v.empresa.trim() || "-"}`,
    `Correo: ${v.email.trim()}`,
    `Teléfono: ${v.telefono.trim() || "-"}`,
    `Servicio requerido: ${v.servicio}`,
    "",
    "Detalle de la campaña o consulta:",
    v.mensaje.trim(),
  ].join("\n");
  window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return "mailto";
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const set = (name: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onBlur = (name: FieldName) => {
    const e = validate(values);
    setErrors((prev) => ({ ...prev, [name]: e[name] }));
  };

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(found) as FieldName[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      setStatus(await deliver(values));
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ok-bg text-ok">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl font-bold text-brand-900">Consulta enviada</h3>
        <p className="leading-relaxed text-muted">
          Recibimos su consulta y nos pondremos en contacto a la brevedad.
        </p>
        <button type="button" className="btn btn-secondary" onClick={() => setStatus("idle")}>
          Enviar otra consulta
        </button>
      </div>
    );
  }

  if (status === "mailto") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ok-bg text-ok">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl font-bold text-brand-900">Su consulta está lista para enviar</h3>
        <p className="leading-relaxed text-muted">
          Abrimos su programa de correo con el mensaje ya redactado. <strong className="text-ink">Falta que presione «Enviar»</strong>{" "}
          allí. Si no se abrió, escríbanos a{" "}
          <a className="font-semibold text-aqua-700 underline" href={`mailto:${CONTACT_INFO.email}`}>
            {CONTACT_INFO.email}
          </a>{" "}
          o por{" "}
          <a className="font-semibold text-aqua-700 underline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          .
        </p>
        <button type="button" className="btn btn-secondary" onClick={() => setStatus("idle")}>
          Volver al formulario
        </button>
      </div>
    );
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="form-nota">
      <p id="form-nota" className="mb-5 text-sm text-muted">
        Los campos marcados con <span className="font-bold text-danger" aria-hidden="true">*</span>
        <span className="sr-only">asterisco</span> son obligatorios.
      </p>

      {hasErrors && (
        <div role="alert" className="mb-5 flex items-start gap-2 rounded-lg border border-danger/30 bg-danger-bg p-3 text-sm text-danger">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Revise los campos marcados en rojo para poder enviar su consulta.</span>
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="mb-5 flex items-start gap-2 rounded-lg border border-danger/30 bg-danger-bg p-3 text-sm text-danger">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            No pudimos preparar el mensaje. Escríbanos a {CONTACT_INFO.email} o por WhatsApp y le respondemos a la brevedad.
          </span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="nombre" label="Nombre completo" required error={errors.nombre}>
          <input
            id="nombre" name="nombre" type="text" autoComplete="name" className="field"
            placeholder="Ej. Ing. Martín Rodríguez" value={values.nombre}
            onChange={(e) => set("nombre", e.target.value)} onBlur={() => onBlur("nombre")}
            aria-required="true" aria-invalid={!!errors.nombre} aria-describedby={errors.nombre ? "nombre-error" : undefined}
          />
        </Field>
        <Field id="empresa" label="Empresa u organismo">
          <input
            id="empresa" name="empresa" type="text" autoComplete="organization" className="field"
            placeholder="Ej. empresa hidroeléctrica o minera" value={values.empresa}
            onChange={(e) => set("empresa", e.target.value)}
          />
        </Field>
        <Field id="email" label="Correo electrónico" required error={errors.email}>
          <input
            id="email" name="email" type="email" autoComplete="email" className="field"
            placeholder="nombre@empresa.com" value={values.email}
            onChange={(e) => set("email", e.target.value)} onBlur={() => onBlur("email")}
            aria-required="true" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
          />
        </Field>
        <Field id="telefono" label="Teléfono de contacto" error={errors.telefono}>
          <input
            id="telefono" name="telefono" type="tel" autoComplete="tel" inputMode="tel" className="field"
            placeholder="+54 9 260 ..." value={values.telefono}
            onChange={(e) => set("telefono", e.target.value)} onBlur={() => onBlur("telefono")}
            aria-invalid={!!errors.telefono} aria-describedby={errors.telefono ? "telefono-error" : undefined}
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="servicio" label="Servicio requerido" required>
          <select
            id="servicio" name="servicio" className="field" value={values.servicio}
            onChange={(e) => set("servicio", e.target.value)} aria-required="true"
          >
            {CONTACT_SERVICE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field id="mensaje" label="Detalle de la campaña o consulta" required error={errors.mensaje}>
          <textarea
            id="mensaje" name="mensaje" rows={5} className="field resize-y"
            placeholder="Describa la ubicación de la cuenca, el alcance del estudio y el cronograma requerido…"
            value={values.mensaje} onChange={(e) => set("mensaje", e.target.value)} onBlur={() => onBlur("mensaje")}
            aria-required="true" aria-invalid={!!errors.mensaje} aria-describedby={errors.mensaje ? "mensaje-error" : undefined}
          />
        </Field>
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-7 w-full sm:w-auto sm:min-w-[16rem] disabled:cursor-wait disabled:opacity-70">
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Preparando…
          </>
        ) : (
          <>
            Enviar requerimiento técnico <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}

function Field({
  id, label, required, error, children,
}: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.9375rem] font-semibold text-brand-900">
        {label}
        {required && (
          <span className="ml-1 text-danger" aria-hidden="true">*</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-danger">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
