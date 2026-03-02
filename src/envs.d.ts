interface ImportMetaEnv {
  readonly ATP_API_DOMAIN_URL: string
  readonly ATP_HIDDEN_ROUTES: string
  readonly ATP_API_GOOGLE_MAP: string
  readonly ATP_API_GOOGLE_CLIENT_ID: string
  readonly ATP_SPOTIFY_CLIENT_ID: string
  readonly ATP_SPOTIFY_CLIENT_SECRET: string
}

interface ImportMeta {
  readonly env: {
    readonly BASE_URL: string
    readonly DEV: boolean
    readonly MODE: string
    readonly PROD: boolean
    readonly SSR: boolean
  }
}

declare const atpenv: ImportMetaEnv
