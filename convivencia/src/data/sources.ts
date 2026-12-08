/** Los cuatro documentos oficiales. Todos: Periódico Oficial del Estado de Chihuahua, Anexo al No. 83, sábado 17 de octubre de 2026. */
export type DocId = 'MLCEC' | 'PU' | 'PPD' | 'LAC';

export interface DocMeta {
  id: DocId;
  short: string;
  title: string;
  issuer: string;
  folletoPages: number;
}

export const DOCS: Record<DocId, DocMeta> = {
  MLCEC: {
    id: 'MLCEC',
    short: 'Acuerdo 141/2026',
    title: 'Marco Local de Convivencia Escolar de Chihuahua',
    issuer: 'Gobierno del Estado de Chihuahua',
    folletoPages: 68,
  },
  PU: {
    id: 'PU',
    short: 'Protocolo Único',
    title:
      'Protocolo Único para la Prevención, Atención y Medidas de no Repetición de la Violencia hacia Niñas, Niños y Adolescentes en Educación Básica del Estado de Chihuahua',
    issuer: 'Secretaría de Educación y Deporte',
    folletoPages: 140,
  },
  PPD: {
    id: 'PPD',
    short: 'Acuerdo 142/2026',
    title: 'Protocolo de Protección Docente',
    issuer: 'Gobierno del Estado de Chihuahua',
    folletoPages: 24,
  },
  LAC: {
    id: 'LAC',
    short: 'Lineamientos de conflictos',
    title: 'Lineamientos para la Atención de Conflictos en el Sector Educativo del Estado de Chihuahua',
    issuer: 'Secretaría de Educación y Deporte',
    folletoPages: 44,
  },
};

export const PUBLICATION = 'Periódico Oficial del Estado de Chihuahua, Anexo al No. 83, sábado 17 de octubre de 2026';
