// Throwaway credentials for the local e2e panel only. It listens on 127.0.0.1.
export const PANEL_URL = process.env.E2E_PANEL_URL ?? 'http://127.0.0.1:8011'
export const PANEL_USERNAME = process.env.E2E_PANEL_USERNAME ?? 'e2e-owner'
export const PANEL_PASSWORD = process.env.E2E_PANEL_PASSWORD ?? 'E2e-Panel-Pass-42'
