/**
 * Borrador local opcional. Por defecto NO se guarda nada.
 * Si la persona lo activa, queda solo en este dispositivo y caduca a las 72 horas.
 */
const PREFIX = 'ruta-borrador:';
const TTL_MS = 72 * 60 * 60 * 1000;

export function loadDraft(id: string, now = Date.now()): Record<string, string> | null {
  try {
    const raw = localStorage.getItem(PREFIX + id);
    if (!raw) return null;
    const { at, values } = JSON.parse(raw) as { at: number; values: Record<string, string> };
    if (now - at > TTL_MS) {
      localStorage.removeItem(PREFIX + id);
      return null;
    }
    return values;
  } catch {
    return null;
  }
}
export function saveDraft(id: string, values: Record<string, string>, now = Date.now()) {
  try { localStorage.setItem(PREFIX + id, JSON.stringify({ at: now, values })); } catch { /* sin espacio o bloqueado */ }
}
export function clearDraft(id: string) {
  try { localStorage.removeItem(PREFIX + id); } catch { /* noop */ }
}
export function clearAllDrafts() {
  try {
    Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => localStorage.removeItem(k));
  } catch { /* noop */ }
}
export const DRAFT_TTL_HOURS = TTL_MS / 3600000;
