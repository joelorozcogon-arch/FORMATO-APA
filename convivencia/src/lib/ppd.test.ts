import { describe, expect, it } from 'vitest';
import { recomendar, SITUACIONES } from './ppd';

describe('recomendar procedimiento (Acuerdo 142)', () => {
  it('sin relación con la función, no aplica', () => {
    expect(recomendar({ relacionConFuncion: false, situacion: 'agresion_fisica' })?.tipo).toBe('no_aplica');
  });
  it('espera respuestas completas', () => {
    expect(recomendar({ relacionConFuncion: null, situacion: null })).toBeNull();
    expect(recomendar({ relacionConFuncion: true, situacion: null })).toBeNull();
  });
  it('agresión, amenaza, acoso inminente, vulnerabilidad extrema y otro inminente van a cautelar', () => {
    for (const s of ['agresion_fisica', 'amenaza_vida', 'acoso_inminente', 'vulnerabilidad_extrema', 'otro_inminente'] as const) {
      expect(recomendar({ relacionConFuncion: true, situacion: s })).toMatchObject({ tipo: 'cautelar', urgente: true });
    }
  });
  it('riesgo no inmediato va a ordinario', () => {
    for (const s of ['amenaza_persistente', 'acoso_sin_agresion', 'otro_no_urgente'] as const) {
      expect(recomendar({ relacionConFuncion: true, situacion: s })).toMatchObject({ tipo: 'ordinario', urgente: false });
    }
  });
  it('acción legal en contra va al procedimiento 5.3', () => {
    expect(recomendar({ relacionConFuncion: true, situacion: 'accion_legal_en_contra' })).toMatchObject({ tipo: 'denuncias', secciones: ['5.3'] });
  });
  it('toda situación listada produce un resultado', () => {
    for (const s of SITUACIONES) expect(recomendar({ relacionConFuncion: true, situacion: s.id })).not.toBeNull();
  });
});
