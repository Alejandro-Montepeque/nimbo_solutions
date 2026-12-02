// Base del API. En desarrollo queda vacío y Vite redirige /api al backend.
// En producción se define con VITE_API_URL al construir (ver README).
const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

export interface QuotePayload {
  nombre: string;
  contacto: string;
  tipo: string;
  mensaje?: string;
}

export async function enviarCotizacion(payload: QuotePayload): Promise<void> {
  const res = await fetch(`${API_BASE}/api/quotes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    let detalle = "";
    try {
      const data = (await res.json()) as { message?: string | string[] };
      detalle = Array.isArray(data.message)
        ? data.message.join(", ")
        : (data.message ?? "");
    } catch {
      /* respuesta sin cuerpo JSON */
    }
    throw new Error(detalle || `Error ${res.status}`);
  }
}
