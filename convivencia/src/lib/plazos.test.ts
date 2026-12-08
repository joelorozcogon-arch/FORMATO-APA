import { describe, expect, it } from 'vitest';
import { addBusinessDays, addCalendarDays, isBusinessDay } from './plazos';

describe('plazos', () => {
  it('3 días hábiles desde un lunes vencen el jueves', () => {
    expect(addBusinessDays('2026-12-07', 3)).toBe('2026-12-10');
  });
  it('salta fin de semana: 3 días hábiles desde un jueves vencen el martes', () => {
    expect(addBusinessDays('2026-12-10', 3)).toBe('2026-12-15');
  });
  it('un viernes de notificación empieza a contar el lunes', () => {
    expect(addBusinessDays('2026-12-11', 1)).toBe('2026-12-14');
  });
  it('respeta días inhábiles capturados', () => {
    expect(addBusinessDays('2026-12-07', 3, new Set(['2026-12-08']))).toBe('2026-12-11');
  });
  it('plazo cero devuelve la misma fecha', () => {
    expect(addBusinessDays('2026-12-07', 0)).toBe('2026-12-07');
  });
  it('rechaza entradas inválidas', () => {
    expect(() => addBusinessDays('hoy', 3)).toThrow();
    expect(() => addBusinessDays('2026-12-07', -1)).toThrow();
  });
  it('días naturales', () => {
    expect(addCalendarDays('2026-10-18', 90)).toBe('2027-01-16');
  });
  it('detecta fin de semana', () => {
    expect(isBusinessDay('2026-12-12')).toBe(false);
    expect(isBusinessDay('2026-12-14')).toBe(true);
  });
});
