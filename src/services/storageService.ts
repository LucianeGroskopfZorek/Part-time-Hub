import type { AppState } from '../types/domain'

const STORAGE_KEY = 'part_time_mvp_state_v1'

/** Browser persistence adapter; this module can later be replaced by an API adapter. */
export function loadState(): Partial<AppState> | null {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? (parsed as Partial<AppState>) : null
  } catch {
    return null
  }
}

export function saveState(state: AppState): void {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Persistence is best-effort (for example, private browsing or storage quota).
  }
}

export function clearState(): void {
  try {
    globalThis.localStorage?.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage access failures and keep the in-memory demo usable.
  }
}
