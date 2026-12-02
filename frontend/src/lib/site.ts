// Datos de contacto y marca. Se pueden sobreescribir al construir con
// variables VITE_* (ver README). Valores de ejemplo por ahora.
export const SITE = {
  email: import.meta.env.VITE_EMAIL ?? "hola@nimbosolutions.com",
  // Número de WhatsApp con código de país, solo dígitos (ej. 50371234567).
  whatsapp: import.meta.env.VITE_WHATSAPP ?? "50300000000",
  linkedin: import.meta.env.VITE_LINKEDIN ?? "#",
} as const;

const WA_TEXT =
  "Hola Nimbo Solutions, me gustaría cotizar un proyecto de: ";

export const whatsappLink = () =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(WA_TEXT)}`;
