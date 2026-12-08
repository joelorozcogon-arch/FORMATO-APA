/**
 * Calculadora de días hábiles.
 * Los Acuerdos hablan de "días hábiles" sin fijar calendario, así que aquí se excluyen
 * sábados y domingos y la persona puede agregar días inhábiles de su calendario escolar.
 * Es una ayuda de cálculo, no una determinación jurídica.
 */
const toUTC = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const toISO = (dt: Date) => dt.toISOString().slice(0, 10);

export function isBusinessDay(iso: string, nonWorking: ReadonlySet<string> = new Set()): boolean {
  const dow = toUTC(iso).getUTCDay();
  return dow !== 0 && dow !== 6 && !nonWorking.has(iso);
}

/** Fecha en que vence un plazo de N días hábiles. El día de la notificación no cuenta (inicia al día siguiente). */
export function addBusinessDays(startISO: string, n: number, nonWorking: ReadonlySet<string> = new Set()): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startISO)) throw new Error('Fecha inválida');
  if (!Number.isInteger(n) || n < 0) throw new Error('Plazo inválido');
  const dt = toUTC(startISO);
  let left = n;
  while (left > 0) {
    dt.setUTCDate(dt.getUTCDate() + 1);
    if (isBusinessDay(toISO(dt), nonWorking)) left--;
  }
  return toISO(dt);
}

export function addCalendarDays(startISO: string, n: number): string {
  const dt = toUTC(startISO);
  dt.setUTCDate(dt.getUTCDate() + n);
  return toISO(dt);
}

export function formatLong(iso: string): string {
  return new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(toUTC(iso));
}
