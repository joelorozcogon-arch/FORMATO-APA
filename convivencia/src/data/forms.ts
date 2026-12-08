import type { FormDef } from '../components/FormDoc';
import { FORMS_PU } from './forms-pu';

const identidadDocente = [
  { id: 'nombre', label: 'Nombre completo' },
  { id: 'cct', label: 'CCT del centro de trabajo' },
  { id: 'empleado', label: 'Número de empleado' },
  { id: 'zona', label: 'Zona escolar' },
  { id: 'contacto', label: 'Teléfono o correo para notificaciones' },
];

export const FORMS: FormDef[] = [
  {
    id: 'solicitud-proteccion',
    title: 'Solicitud de protección (procedimiento cautelar u ordinario)',
    subtitle: 'Protocolo de Protección Docente, Acuerdo 142/2026, numerales 5.1.2 y 5.2.2',
    source: { doc: 'PPD', at: 'el Acuerdo 142/2026, numerales 5.1.2 y 5.2.2' },
    intro:
      'Reúne el contenido mínimo que pide el Acuerdo. En el procedimiento cautelar la solicitud puede hacerse por teléfono, mensaje o correo; en el ordinario debe ser por escrito. Úsalo como guion o como escrito.',
    warning:
      'Si el riesgo es inminente no esperes a llenar este formato: avisa primero a tu autoridad escolar y pide ayuda de emergencia. Después lo completas.',
    sections: [
      { title: 'Datos de quien solicita', fields: identidadDocente },
      {
        title: 'Procedimiento',
        fields: [
          { id: 'proc', label: 'Procedimiento que solicito', type: 'select', options: ['Cautelar (riesgo grave o inminente)', 'Ordinario (riesgo no inmediato)'] },
          { id: 'fecha', label: 'Fecha de la solicitud', type: 'date' },
        ],
      },
      {
        title: 'Hechos',
        fields: [
          { id: 'hechos', label: 'Descripción de los hechos que generan la solicitud', type: 'textarea', rows: 6, hint: 'Qué pasó, cuándo, dónde y quién estuvo presente. Solo hechos, sin juicios.' },
          { id: 'fuente', label: 'Origen o fuente del riesgo, si es conocida', type: 'textarea', rows: 2 },
          { id: 'vinculo', label: 'Relación de los hechos con mi función educativa', type: 'textarea', rows: 2, hint: 'El Protocolo solo aplica si existe esa relación.' },
        ],
      },
      {
        title: 'Pruebas',
        fields: [{ id: 'pruebas', label: 'Elementos de prueba disponibles, o los que el Comité pueda recabar', type: 'textarea', rows: 3, hint: 'Mensajes, capturas, grabaciones, testigos, partes, actas.' }],
      },
    ],
    signatures: ['Nombre y firma de quien solicita', 'Sello o firma de quien recibe'],
  },
  {
    id: 'solicitud-denuncia-infundada',
    title: 'Solicitud de acompañamiento ante denuncia o queja infundada',
    subtitle: 'Protocolo de Protección Docente, Acuerdo 142/2026, numeral 5.3.2',
    source: { doc: 'PPD', at: 'el Acuerdo 142/2026, numeral 5.3.2' },
    intro: 'Aplica cuando eres la persona señalada en una queja administrativa, queja ante derechos humanos, denuncia penal, demanda civil o laboral. Debes anexar copia del documento con el que se ejerce la acción en tu contra.',
    sections: [
      { title: 'Datos de quien solicita', fields: identidadDocente },
      {
        title: 'Acción en mi contra',
        fields: [
          { id: 'tipo', label: 'Tipo de acción', type: 'select', options: ['Queja administrativa', 'Queja ante organismo de derechos humanos', 'Denuncia penal', 'Demanda civil', 'Demanda laboral', 'Otra'] },
          { id: 'fechaDoc', label: 'Fecha del documento', type: 'date' },
          { id: 'hechos', label: 'Descripción de los hechos', type: 'textarea', rows: 6 },
          { id: 'anexo', label: 'Documento que anexo (copia)', hint: 'Es requisito del Acuerdo.' },
        ],
      },
    ],
    signatures: ['Nombre y firma de quien solicita', 'Sello o firma de quien recibe'],
  },
  {
    id: 'recurso-revision',
    title: 'Recurso de revisión ante el Comité General',
    subtitle: 'Protocolo de Protección Docente, Acuerdo 142/2026, Capítulo octavo',
    source: { doc: 'PPD', at: 'el Acuerdo 142/2026, Capítulo octavo' },
    intro: 'Se presenta ante el Comité Técnico, por cualquier medio habilitado, dentro de tres días hábiles contados desde la notificación. Contiene los seis elementos mínimos que exige el Acuerdo.',
    sections: [
      { title: 'Persona interviniente', fields: [{ id: 'nombre', label: 'Nombre completo' }, { id: 'contacto', label: 'Datos de contacto' }] },
      {
        title: 'Inconformidad',
        fields: [
          { id: 'determinacion', label: 'Determinación de la que me inconformo', type: 'textarea', rows: 3 },
          { id: 'fechaNotif', label: 'Fecha en que me fue notificada', type: 'date' },
          { id: 'argumentos', label: 'Argumentos por los que no estoy conforme', type: 'textarea', rows: 6 },
          { id: 'pruebas', label: 'Pruebas que ofrezco, en su caso', type: 'textarea', rows: 3 },
        ],
      },
    ],
    signatures: ['Firma o huella de la persona interviniente', 'Sello o firma de quien recibe'],
  },
];


const partes = { title: 'Información de las partes', fields: [
  { id: 'p1', label: 'Parte 1: nombre completo y cargo o función' },
  { id: 'p2', label: 'Parte 2: nombre completo y cargo o función' },
  { id: 'p3', label: 'Otras partes (si las hay)', type: 'textarea' as const, rows: 2 },
] };
const lugarFecha = { id: 'lugarFecha', label: 'Lugar y fecha' };
const firmasRC = ['Firma de las partes', 'Firma del personal directivo', 'Firma del representante sindical o acompañante (según corresponda)', 'Nombre y firma de la persona intérprete (en su caso)'];
const srcLAC = (at: string) => ({ doc: 'LAC' as const, at });

export const FORMS_RC: FormDef[] = [
  {
    id: 'rc01', title: 'Anexo 01 RC.01 · Registro de conflicto', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 01 RC.01'),
    footer: 'Reproduce los campos del Anexo 01 RC.01 de los Lineamientos. Es una réplica de apoyo; el registro oficial se hace en el sistema de expediente electrónico que implemente la SEyD (arts. 15 y 16).',
    sections: [
      { title: 'Datos de quien registra', fields: [lugarFecha, { id: 'nombre', label: 'Nombre' }, { id: 'cargo', label: 'Cargo' }, { id: 'cct', label: 'Centro escolar y C.C.T.' }, { id: 'turno', label: 'Turno' }, { id: 'contacto', label: 'Correo electrónico y celular' }] },
      { title: 'Condiciones de las partes', fields: [
        { id: 'indigena', label: '¿Alguna de las partes pertenece a pueblo o comunidad indígena?', type: 'select', options: ['Sí', 'No'] },
        { id: 'indigenaEsp', label: 'Especificar' },
        { id: 'interprete', label: '¿Alguna de las partes requiere servicio de interpretación o traducción?', type: 'select', options: ['Sí', 'No'] },
        { id: 'lengua', label: 'Lengua materna o hablante de' },
      ] },
      { title: 'Relato', fields: [{ id: 'relato', label: '¿Qué sucedió, cómo se enteró de lo sucedido y a quién informó sobre la situación? (especifique fecha, modo y lugar)', type: 'textarea', rows: 8 }] },
    ],
    signatures: ['Nombre, firma y cargo de la persona que relata el conflicto'],
  },
  {
    id: 'rc03', title: 'Anexo 03 RC.03 · Entrevista individual', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 03 RC.03'),
    sections: [{ title: 'Entrevista', fields: [
      { id: 'percepcion', label: 'Percepción del conflicto', type: 'textarea', rows: 5 },
      { id: 'emociones', label: 'Emociones y sentimientos expresados', type: 'textarea', rows: 5 },
      { id: 'expectativas', label: 'Expectativas respecto a la resolución del conflicto', type: 'textarea', rows: 5 },
      { id: 'entrevistada', label: 'Nombre, cargo, correo electrónico y celular de la persona entrevistada' },
    ] }],
    signatures: ['Nombre y firma de la persona entrevistada', 'Nombre y firma de la persona intérprete (en su caso)'],
  },
  {
    id: 'rc04', title: 'Anexo 04 RC.04 · Resultados de la entrevista', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 04 RC.04'),
    sections: [{ title: 'Percepción, emociones y expectativas', fields: [{ id: 'resultados', label: 'Resultado del análisis (causas del conflicto, intereses de las partes y viabilidad de MASC)', type: 'textarea', rows: 12 }] }],
    signatures: ['Nombre, firma y cargo de la persona entrevistadora'],
  },
  {
    id: 'rc05', title: 'Anexo 05 RC.05 · Minuta de la reunión conjunta', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 05 RC.05'),
    sections: [
      { title: 'Datos', fields: [lugarFecha] },
      partes,
      { title: 'Minuta', fields: [{ id: 'minuta', label: 'Acuerdos establecidos, fecha de cumplimiento y fecha programada para seguimiento', type: 'textarea', rows: 10 }] },
    ],
    signatures: firmasRC,
  },
  {
    id: 'rc06', title: 'Anexo 06 RC.06 · Seguimiento y modificación de acuerdos', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 06 RC.06'),
    sections: [
      { title: 'Datos', fields: [lugarFecha] },
      partes,
      { title: 'Modificación', fields: [{ id: 'mod', label: 'Si los acuerdos fueron modificados: justifique las razones, describa los nuevos compromisos y precise la fecha programada para su cumplimiento y seguimiento', type: 'textarea', rows: 8 }] },
    ],
    signatures: firmasRC,
    footer: 'Declaración del formato oficial: “Manifiesto mi conformidad con la modificación de los acuerdos previamente establecidos, reconociendo que el motivo expuesto para dicho cambio es válido y justificable. Me comprometo a cumplir con los nuevos acuerdos asumidos en esta reunión, con el objetivo de avanzar en la resolución del conflicto de manera constructiva y colaborativa.”',
  },
  {
    id: 'rc07', title: 'Anexo 07 RC.07 · Constancia de no continuidad del proceso', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 07 RC.07'),
    sections: [
      { title: 'Datos', fields: [lugarFecha] },
      partes,
      { title: 'Motivo', fields: [{ id: 'motivo', label: 'Motivo de la no continuidad', type: 'textarea', rows: 8 }] },
    ],
    signatures: ['Nombre y firma de las partes', 'Nombre y firma de la persona que atiende el conflicto', 'Nombre y firma del representante sindical o acompañante (según corresponda)', 'Nombre y firma de la persona intérprete (en su caso)'],
    footer: 'Declaración del formato oficial: “Manifiesto que no estoy de acuerdo en continuar con el proceso de diálogo y/o el cumplimiento de los acuerdos previamente establecidos, siendo consciente que el proceso se canalizará a la autoridad superior inmediata.”',
  },
];


const _decl = (txt: string) => `Declaración del formato oficial: “${txt}”`;
const _firmas = ['Nombre y firma de las partes', 'Nombre y firma de la persona que atiende el conflicto', 'Nombre y firma del representante sindical o acompañante (según corresponda)', 'Nombre y firma de la persona intérprete (en su caso)'];

FORMS_RC.push(
  {
    id: 'rc08', title: 'Anexo 08 RC.08 · Cumplimiento total de acuerdos', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 08 RC.08'),
    sections: [{ title: 'Datos', fields: [lugarFecha] }, partes, { title: 'Minuta de la reunión', fields: [{ id: 'minuta', label: 'Minuta de la reunión', type: 'textarea', rows: 8 }] }],
    signatures: _firmas,
    footer: _decl('Manifiesto estar de acuerdo con la solución del conflicto, comprometiéndome firmemente a dar cumplimiento a los acuerdos establecidos.'),
  },
  {
    id: 'rc09', title: 'Anexo 09 RC.09 · Constancia de inconformidad del proceso con esta instancia', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 09 RC.09'),
    sections: [{ title: 'Datos', fields: [lugarFecha] }, partes, { title: 'Minuta de la reunión', fields: [{ id: 'minuta', label: 'Minuta de la reunión', type: 'textarea', rows: 8 }] }],
    signatures: _firmas,
    footer: _decl('Manifiesto que no estoy de acuerdo en continuar con el proceso de diálogo y/o el cumplimiento de los acuerdos previamente establecidos, siendo consciente que el proceso se canalizará a la autoridad superior inmediata.'),
  },
  {
    id: 'rc10', title: 'Anexo 10 RC.10 · Invitación al proceso de mediación', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 10 RC.10'),
    sections: [
      {
        title: 'Datos de la invitación',
        fields: [
          { id: 'exp', label: 'Expediente No.' },
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'invitada', label: 'Nombre completo de la persona invitada' },
          { id: 'cargo', label: 'Cargo de la persona invitada' },
          { id: 'escuela', label: 'Escuela y CCT al que pertenece' },
          { id: 'cita', label: 'Fecha de la cita', type: 'date' },
          { id: 'hora', label: 'Hora de la cita', type: 'time' },
          { id: 'facilitador', label: 'Persona facilitadora encargada del proceso' },
          { id: 'area', label: 'Área, Departamento o Unidad de Mediación y domicilio' },
          { id: 'tel', label: 'Teléfonos para informes o aclaraciones' },
        ],
      },
    ],
    signatures: ['Nombre y firma de la persona titular del área, unidad o departamento de mediación'],
    footer: 'Texto del formato oficial: con fundamento en el artículo 8 fracciones XX y XXII y 170 de la Ley Estatal de Educación se hace la cordial invitación a ser parte de un procedimiento que tendrá la finalidad de facilitar las vías del diálogo y la búsqueda de común acuerdo. Verifica los artículos en tu ejemplar.',
  },
  {
    id: 'rc11', title: 'Anexo 11 RC.11 · Aceptación al proceso de mediación y compromiso de confidencialidad', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 11 RC.11'),
    sections: [
      {
        title: 'Datos',
        fields: [
          { id: 'exp', label: 'Expediente' },
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'hora', label: 'Hora', type: 'time' },
          { id: 'participantes', label: 'Nombre de participantes', type: 'textarea', rows: 2 },
          { id: 'area', label: 'Instalaciones del Área, Departamento o Unidad de Mediación (domicilio)' },
        ],
      },
    ],
    signatures: ['Nombre y firma del participante', 'Nombre y firma de la persona facilitadora', 'Nombre y firma de la persona intérprete (en su caso)', 'Representante sindical o acompañante (según corresponda)'],
    footer: 'El formato oficial incluye un compromiso de confidencialidad (con la excepción de información que revele un posible delito) y una aceptación de participación voluntaria, sin garantía de acuerdo, de buena fe. Este formato reproduce solo los datos. Consulta el texto completo en el Anexo 11 RC.11 de los Lineamientos.',
  },
  {
    id: 'rc12', title: 'Anexo 12 RC.12 · Constancia de asistencia', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 12 RC.12'),
    sections: [
      {
        title: 'Datos',
        fields: [
          { id: 'fecha', label: 'Fecha de expedición', type: 'date' },
          { id: 'nombre', label: 'Nombre de la persona que acudió' },
          { id: 'dia', label: 'Día de asistencia', type: 'date' },
          { id: 'horario', label: 'Horario' },
          { id: 'otra', label: 'Persona con quien existe el conflicto' },
          { id: 'area', label: 'Área, Departamento o Unidad de Mediación y Convivencia (domicilio)' },
          { id: 'tel', label: 'Teléfono para informes' },
        ],
      },
    ],
    signatures: ['Nombre de la persona facilitadora adscrita al área, unidad o departamento de Mediación y Convivencia'],
    footer: 'Texto del formato oficial: la constancia se expide con la finalidad de justificar la salida del centro escolar, para los fines administrativos conducentes.',
  },
);

FORMS_RC.push({
  id: 'rc02', title: 'Anexo 02 RC.02 · Aviso de privacidad simplificado', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
  source: srcLAC('Anexo 02 RC.02'),
  intro: 'El texto del aviso es el del formato oficial. Los espacios en blanco corresponden a los datos del responsable, que deben capturarse en cada caso.',
  sections: [
    {
      title: 'Responsable del tratamiento',
      fields: [
        { id: 'resp', label: 'Nombre del responsable' },
        { id: 'dom', label: 'Domicilio (calle, número, colonia, C.P.)' },
        { id: 'web', label: 'Página web' },
        { id: 'tel', label: 'Teléfono' },
      ],
    },
    {
      title: 'Unidad de Transparencia (derechos ARCOP)',
      fields: [
        { id: 'utdom', label: 'Domicilio de la Unidad de Transparencia' },
        { id: 'utweb', label: 'Página web' },
        { id: 'uttel', label: 'Teléfono y extensión' },
        { id: 'utmail', label: 'Correo electrónico' },
      ],
    },
    { title: 'Fechas', fields: [{ id: 'fecha', label: 'Fecha de elaboración', type: 'date' }] },
  ],
  signatures: ['Nombre completo y firma de consentimiento', 'Fecha'],
  footer:
    'Texto del formato oficial. Responsable: es responsable del tratamiento y salvaguarda de los datos personales conforme al artículo 66 de la Ley de Protección de Datos Personales del Estado de Chihuahua y sus lineamientos. Datos que se recaban: del personal directivo, docente o de apoyo, nombre completo, RFC, domicilio particular, teléfono, correo electrónico y firma autógrafa; de la madre, padre o tutor, de ser necesario, nombre completo, RFC, domicilio particular, teléfono y firma autógrafa. Datos sensibles: no se recaban. Finalidades: documentar y dar seguimiento a situaciones de convivencia escolar, integrar el expediente de la intervención educativa, facilitar la resolución pacífica y restaurativa, generar reportes internos y cumplir disposiciones legales. Transferencias: área de mediación, representación sindical u otras instancias de acompañamiento, Coordinación o Dirección Jurídica (revisión y validación de acuerdos), y Secretaría de Educación y Deporte (informes estadísticos), además de las que requiera una autoridad competente debidamente fundadas y motivadas. Derechos ARCOP: acceso, rectificación, cancelación u oposición y portabilidad, ante la Unidad de Transparencia o por la Plataforma Nacional de Transparencia. Teléfono de la Unidad de Transparencia que publica el formato: (614) 429-13-35, extensión 13133.',
});

const _persona = (n: number) => [
  { id: `p${n}nombre`, label: `Persona usuaria ${n}: nombre completo` },
  { id: `p${n}edad`, label: 'Edad' },
  { id: `p${n}civil`, label: 'Estado civil' },
  { id: `p${n}dom`, label: 'Domicilio y teléfono' },
  { id: `p${n}id`, label: 'Identificación oficial vigente (tipo, número de folio, expedida por)' },
  { id: `p${n}puesto`, label: 'Puesto que desempeña' },
  { id: `p${n}escuela`, label: 'Escuela, CCT y ciudad donde labora' },
];

FORMS_RC.push(
  {
    id: 'rc13', title: 'Anexo 13 RC.13 · Convenio de mediación', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo. Lo elabora la persona facilitadora',
    source: srcLAC('Anexo 13 RC.13'),
    intro: 'Este convenio lo celebra la persona facilitadora adscrita al DMC o la UMC. Aquí se captura lo que varía en cada caso. Las declaraciones y cláusulas del formato oficial se resumen al final, y el texto completo está en el Anexo 13 RC.13.',
    sections: [
      {
        title: 'Datos del expediente',
        fields: [
          { id: 'exp', label: 'Expediente' },
          { id: 'convenio', label: 'Convenio No.' },
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'hora', label: 'Hora', type: 'time' },
          { id: 'area', label: 'Departamento o Unidad de Mediación y Convivencia (subsistema y domicilio)' },
          { id: 'facilitador', label: 'Persona facilitadora' },
        ],
      },
      {
        title: 'Antecedentes',
        fields: [
          { id: 'fsolicitud', label: 'Fecha en que la persona usuaria solicitó la intervención', type: 'date' },
          { id: 'conflicto', label: 'Conflicto que motivó la solicitud', type: 'textarea', rows: 4, hint: 'Circunstancias de tiempo, lugar y modo, de forma clara y resumida.' },
          { id: 'finvitacion', label: 'Fecha y folio de la invitación a la persona usuaria invitada' },
          { id: 'fsesion', label: 'Fecha de la sesión conjunta', type: 'date' },
        ],
      },
      { title: 'Persona usuaria 1', fields: _persona(1) },
      { title: 'Persona usuaria 2', fields: _persona(2) },
      {
        title: 'Acuerdos (cláusula primera)',
        fields: [
          { id: 'ac1', label: 'Acuerdo 1', type: 'textarea', rows: 2 },
          { id: 'ac2', label: 'Acuerdo 2', type: 'textarea', rows: 2, hint: 'El formato oficial incluye el compromiso de mantener una convivencia cordial y respetuosa, de forma personal y por medios electrónicos, virtuales o digitales.' },
          { id: 'ac3', label: 'Otros acuerdos', type: 'textarea', rows: 3 },
        ],
      },
    ],
    signatures: ['Nombre y firma, persona usuaria 1', 'Nombre y firma, persona usuaria 2', 'Persona facilitadora', 'Titular del Departamento o Unidad de Mediación', 'Persona intérprete (en su caso)'],
    footer:
      'Resumen del formato oficial. Declaraciones: las partes manifiestan su voluntad de sujetarse al diálogo asistido, reconocen la personalidad con que comparecen, declaran bajo protesta de decir verdad dónde laboran, y saben que el proceso se rige por los principios de la Ley General de Mecanismos Alternativos de Solución de Controversias, principalmente la confidencialidad. Se les informa que las obligaciones de contenido ético o moral pueden constar en el convenio sin ser susceptibles de ejecución coactiva, que los acuerdos deben cumplirse en los términos pactados, que en caso de incumplimiento se aplican las acciones de seguimiento de los Lineamientos, y que el área da seguimiento. Cláusulas: segunda, que no existe dolo, mala fe, error, lesión ni violencia, y que pueden acudir a una remediación para un convenio modificatorio; tercera, lectura, aprobación, ratificación y firma.',
  },
  {
    id: 'rc14', title: 'Anexo 14 RC.14 · Manifestación de voluntad para participar en proceso de remediación', subtitle: 'Lineamientos para la Atención de Conflictos en el Sector Educativo',
    source: srcLAC('Anexo 14 RC.14'),
    sections: [
      {
        title: 'Datos',
        fields: [
          { id: 'area', label: 'Departamento o Unidad de Mediación y Convivencia' },
          { id: 'folio', label: 'Folio del expediente' },
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'lugar', label: 'Lugar' },
        ],
      },
      {
        title: 'Identificación de la persona participante',
        fields: [
          { id: 'nombre', label: 'Nombre completo' },
          { id: 'cargo', label: 'Cargo o función dentro del sector educativo' },
          { id: 'centro', label: 'Centro de trabajo o institución educativa' },
          { id: 'nivel', label: 'Nivel educativo, según corresponda' },
          { id: 'municipio', label: 'Municipio' },
          { id: 'traductora', label: 'Persona traductora (en su caso)' },
        ],
      },
      { title: 'Recepción', fields: [{ id: 'frecepcion', label: 'Fecha de recepción', type: 'date' }, { id: 'recibe', label: 'Quien recibe o da fe del documento (nombre y cargo)' }, { id: 'lengua', label: 'Lengua materna de la persona intérprete (en su caso)' }] },
    ],
    signatures: ['Nombre y firma de la persona participante', 'Nombre y firma de la persona facilitadora', 'Nombre y firma de quien recibe o da fe del documento', 'Nombre y firma de la persona intérprete (en su caso)'],
    footer:
      'Resumen del formato oficial. Antecedentes: la persona firmante participó en un proceso de mediación cuyos acuerdos o convenio tuvieron seguimiento, y en esa fase se advirtió su incumplimiento total o parcial. Manifestación: de manera libre, informada y voluntaria, la persona manifiesta su disposición a participar en un proceso de remediación, entiende que su finalidad es abrir un nuevo espacio de diálogo para analizar las causas del incumplimiento y, en su caso, construir acuerdos actualizados, y que participa sin presión ni coacción. Compromiso: conducirse con respeto, apertura y buena fe. Los nuevos acuerdos constarán en un nuevo convenio firmado por las partes y por las personas servidoras públicas que intervengan. Nota del formato: aceptar participar no implica la obligación de llegar a un acuerdo, sino la disposición de dialogar y explorar alternativas.',
  },
);

FORMS_RC.sort((a, b) => a.id.localeCompare(b.id));

FORMS.push(...FORMS_RC, ...FORMS_PU);

export const getForm = (id: string) => FORMS.find((f) => f.id === id);
