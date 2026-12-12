import { NextResponse } from "next/server";

/**
 * Envío del formulario de contacto.
 * Si existe la variable de entorno FORMSPREE_URL (p. ej. https://formspree.io/f/xxxx)
 * la consulta se reenvía a Formspree. Si no existe, responde 501 y el formulario
 * usa el envío por correo (mailto).
 */
export async function POST(request: Request) {
  const endpoint = process.env.FORMSPREE_URL;
  if (!endpoint) return NextResponse.json({ configured: false }, { status: 501 });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const pick = (k: string) => (typeof data[k] === "string" ? (data[k] as string).slice(0, 5000) : "");
  const payload = {
    nombre: pick("nombre"),
    empresa: pick("empresa"),
    email: pick("email"),
    telefono: pick("telefono"),
    servicio: pick("servicio"),
    mensaje: pick("mensaje"),
    _replyto: pick("email"),
    _subject: `Solicitud de presupuesto: ${pick("servicio")}`,
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return NextResponse.json({ ok: false }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
