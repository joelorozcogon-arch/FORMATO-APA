/** Lógica de orientación del Protocolo de Protección Docente (Acuerdo 142/2026). Solo orienta; decide el Comité Técnico. */
export type Situacion =
  | 'agresion_fisica'
  | 'amenaza_vida'
  | 'acoso_inminente'
  | 'vulnerabilidad_extrema'
  | 'amenaza_persistente'
  | 'acoso_sin_agresion'
  | 'accion_legal_en_contra'
  | 'otro_inminente'
  | 'otro_no_urgente';

export interface Respuestas {
  relacionConFuncion: boolean | null;
  situacion: Situacion | null;
}

export type Resultado =
  | { tipo: 'no_aplica'; motivo: string }
  | { tipo: 'cautelar' | 'ordinario' | 'denuncias'; secciones: string[]; urgente: boolean };

export const SITUACIONES: { id: Situacion; label: string; group: 'urgente' | 'no_urgente' | 'legal' }[] = [
  { id: 'agresion_fisica', label: 'Me agredieron físicamente o intentaron hacerlo (dentro o fuera de la escuela)', group: 'urgente' },
  { id: 'amenaza_vida', label: 'Me amenazaron, de forma expresa o tácita, contra mi integridad física o mi vida', group: 'urgente' },
  { id: 'acoso_inminente', label: 'Hay actos de acoso que ya generan un riesgo real e inminente para mi integridad', group: 'urgente' },
  { id: 'vulnerabilidad_extrema', label: 'Estoy en vulnerabilidad extrema por conflictos comunitarios, sociales o de seguridad pública en la zona donde trabajo', group: 'urgente' },
  { id: 'otro_inminente', label: 'Otra situación que representa un peligro inminente y grave que no admite demora', group: 'urgente' },
  { id: 'amenaza_persistente', label: 'Hay una amenaza real, persistente o que puede escalar, pero no es un peligro inmediato', group: 'no_urgente' },
  { id: 'acoso_sin_agresion', label: 'Hay presiones indebidas, intimidación o indicios de acoso, sin que haya ocurrido una agresión directa', group: 'no_urgente' },
  { id: 'otro_no_urgente', label: 'Otra situación de riesgo ligada a mi función que no exige respuesta inmediata', group: 'no_urgente' },
  { id: 'accion_legal_en_contra', label: 'Presentaron en mi contra una queja, denuncia, demanda o procedimiento que creo infundado, sin sustento o de represalia', group: 'legal' },
];

export function recomendar(r: Respuestas): Resultado | null {
  if (r.relacionConFuncion === null) return null;
  if (r.relacionConFuncion === false) {
    return {
      tipo: 'no_aplica',
      motivo:
        'El Protocolo solo aplica cuando existe relación causal entre la situación y la función educativa. No aplica a conflictos estrictamente personales sin vínculo con la función (Acuerdo 142, numeral 1.2, punto 4).',
    };
  }
  if (!r.situacion) return null;
  switch (r.situacion) {
    case 'agresion_fisica':
    case 'amenaza_vida':
    case 'acoso_inminente':
    case 'vulnerabilidad_extrema':
    case 'otro_inminente':
      return { tipo: 'cautelar', secciones: ['5.1'], urgente: true };
    case 'amenaza_persistente':
    case 'acoso_sin_agresion':
    case 'otro_no_urgente':
      return { tipo: 'ordinario', secciones: ['5.2'], urgente: false };
    case 'accion_legal_en_contra':
      return { tipo: 'denuncias', secciones: ['5.3'], urgente: false };
  }
}
