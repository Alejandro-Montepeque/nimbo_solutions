/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_EMAIL?: string;
  readonly VITE_WHATSAPP?: string;
  readonly VITE_LINKEDIN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
