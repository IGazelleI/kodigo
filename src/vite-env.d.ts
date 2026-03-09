/// <reference types="vite/client" />

// Vite Type Options
interface ViteTypeOptions {
    strictImportMetaEnv: unknown
}
  
// Import Meta Env
interface ImportMetaEnv {
    readonly VITE_APP_TITLE: string
    readonly VITE_BACKEND_ENDPOINT: string
}

// Import Meta
interface ImportMeta {
    readonly env: ImportMetaEnv
}