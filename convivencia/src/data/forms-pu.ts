import type { FormDef } from '../components/FormDoc';

const plantel = [
  { id: 'escuela', label: 'Escuela o centro educativo' },
  { id: 'cct', label: 'CCT' },
  { id: 'municipio', label: 'Municipio o ciudad' },
];

const NOTA = 'Los formatos anexos del Protocolo Único tienen carácter ejemplificativo. Se pueden usar otros siempre que contengan los elementos que exige la normatividad estatal (nota al inicio de los Anexos).';

export const FORMS_PU: FormDef[] = [
  {
    id: 'pu-anexo-1',
    title: 'Anexo 1. Acuse de conocimiento del Protocolo (madres, padres, tutores)',
    subtitle: 'Protocolo Único, Anexo 1',
    source: { doc: 'PU', at: 'Anexo 1' },
    intro: NOTA,
    sections: [
      { title: 'Datos', fields: [{ id: 'fecha', label: 'Fecha', type: 'date' }, { id: 'nombre', label: 'Nombre de la madre, padre, tutora o cuidadora' }, { id: 'nna', label: 'Nombre de la niña, niño o adolescente' }, ...plantel.slice(0, 2)] },
    ],
    signatures: ['Firma de la madre, padre, persona tutora o cuidadora'],
    footer:
      'Confirmo tener conocimiento de la información referente al Protocolo Único para la Prevención, Atención y Medidas de no Repetición de la Violencia hacia Niñas, Niños y Adolescentes en educación básica del Estado de Chihuahua. Conozco y entiendo cuáles son los procedimientos y responsabilidades de las autoridades educativas escolares, figuras educativas y madres, padres de familia, personas tutoras o cuidadoras a favor de evitar y eliminar cualquier tipo de violencia, mediante su prevención, atención y medidas de no repetición. Me comprometo a aplicar y respetar las medidas que se señalan en este documento y a ser corresponsable con dichas medidas.',
  },
  {
    id: 'pu-anexo-2',
    title: 'Anexo 2. Acuse de conocimiento del Protocolo (personal escolar)',
    subtitle: 'Protocolo Único, Anexo 2',
    source: { doc: 'PU', at: 'Anexo 2' },
    intro: NOTA,
    sections: [
      {
        title: 'Datos',
        fields: [
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'nombre', label: 'Nombre completo' },
          { id: 'calidad', label: 'En calidad de', type: 'select', options: ['Autoridad educativa escolar', 'Figura educativa', 'Persona relacionada con las actividades del entorno escolar'] },
          { id: 'cargo', label: 'Cargo o servicio que desempeña' },
          ...plantel.slice(0, 2),
        ],
      },
    ],
    signatures: ['Firma'],
    footer:
      'Declaro haber recibido, leído y comprendido el Protocolo Único para la Prevención, Atención y Medidas de no Repetición de la Violencia hacia Niñas, Niños y Adolescentes en el Estado de Chihuahua. Conozco los procedimientos de prevención, detección, intervención, notificación, canalización y seguimiento, y las obligaciones que tengo en mi calidad. Me comprometo a cumplir con las responsabilidades que me corresponden, a actuar conforme al principio del interés superior de la niñez y a ser corresponsable en la construcción de espacios escolares seguros y libres de violencia.',
  },
  {
    id: 'pu-anexo-3',
    title: 'Anexo 3. Acta de hechos',
    subtitle: 'Protocolo Único, Anexo 3',
    source: { doc: 'PU', at: 'Anexo 3' },
    intro: NOTA,
    warning:
      'Escribe solo lo manifestado, sin suposiciones, rumores ni interpretaciones. No pegues ni describas material sensible. Al archivar el acta, anexa copia del aviso de privacidad. Esta aplicación no guarda el texto salvo que actives el borrador local.',
    sections: [
      {
        title: 'Lugar y fecha',
        fields: [
          ...plantel,
          { id: 'domicilio', label: 'Domicilio de la escuela' },
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'hora', label: 'Hora', type: 'time' },
          { id: 'quien', label: 'Quien levanta el acta (nombre y función)' },
          { id: 'presentes', label: 'Personas presentes' },
        ],
      },
      {
        title: 'Tipo de violencia identificada',
        fields: [{ id: 'tipo', label: 'Probable caso de', type: 'select', options: ['Acoso escolar', 'Violencia sexual', 'Maltrato', 'Violencia digital', 'Otro'] }, { id: 'otro', label: 'Si es otro, cuál' }],
      },
      {
        title: 'Persona educanda víctima',
        fields: [{ id: 'victima', label: 'Nombre' }, { id: 'grado', label: 'Grado' }, { id: 'grupo', label: 'Grupo' }, { id: 'turno', label: 'Turno' }],
      },
      {
        title: 'Hechos',
        fields: [
          { id: 'hechos', label: 'Hechos con las manifestaciones libres y espontáneas', type: 'textarea', rows: 10, hint: 'Anota las conductas y acciones de la persona a quien se imputan, y las circunstancias de modo, tiempo y lugar.' },
          { id: 'señalada', label: 'Persona señalada: nombre' },
          { id: 'relacion', label: 'Relación con la víctima' },
          { id: 'funcion', label: 'Cargo o función, si aplica' },
          { id: 'signos', label: 'Signos visibles o referidos de afectación', type: 'textarea', rows: 3, hint: 'Llanto, aislamiento, dolor, lesiones visibles, temor, cambios de conducta, bajo rendimiento, ausentismo.' },
          { id: 'vuln', label: 'Condición de vulnerabilidad que requiera atención, si se identifica', type: 'textarea', rows: 2 },
          { id: 'testigos', label: 'Testigos presenciales (si los hay)', type: 'textarea', rows: 2 },
          { id: 'evidencias', label: 'Evidencias recopiladas', type: 'textarea', rows: 2, hint: 'Testimonios, fotografías si hay lesiones visibles, capturas en violencia digital, documentos.' },
        ],
      },
      {
        title: 'Acuerdos',
        fields: [
          { id: 'primero', label: 'Primero. Se remitirá esta acta a las autoridades correspondientes según el tipo de violencia', type: 'textarea', rows: 2 },
          { id: 'proteccion', label: 'Segundo. Acciones inmediatas de protección a la persona educanda', type: 'textarea', rows: 4 },
          { id: 'notificacion', label: 'Tercero. Notificación a la madre, padre, tutor o cuidadora y medidas implementadas', type: 'textarea', rows: 2 },
        ],
      },
    ],
    signatures: ['Nombre, cargo y firma de quien recaba la información', 'Testigo 1, nombre y firma', 'Testigo 2, nombre y firma'],
    footer: 'Nota del Protocolo: anexar a esta acta una copia del Aviso de Privacidad (Anexo 9, disponible en esta sección de formatos).',
  },
  {
    id: 'pu-anexo-4',
    title: 'Anexo 4. Oficio de notificación a PPNNA y FGE',
    subtitle: 'Protocolo Único, Anexo 4',
    source: { doc: 'PU', at: 'Anexo 4' },
    intro: NOTA,
    sections: [
      {
        title: 'Datos del oficio',
        fields: [
          { id: 'asunto', label: 'Asunto' },
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'direccion', label: 'Nombre de la persona con funciones de dirección' },
          ...plantel,
          { id: 'localidad', label: 'Localidad' },
          { id: 'fechaHechos', label: 'Día en que ocurrieron los hechos', type: 'date' },
          { id: 'dest', label: 'Destinatario', type: 'select', options: ['Procuraduría de Protección de Niñas, Niños y Adolescentes', 'Fiscalía General del Estado', 'Ambas'] },
        ],
      },
    ],
    signatures: ['Firma de la persona con funciones de dirección del plantel'],
    footer:
      'En cumplimiento a lo establecido por los artículos 16, 164, 165, 166 y 167 de la Ley de los Derechos de Niñas, Niños y Adolescentes del Estado de Chihuahua, hago del conocimiento inmediato lo sucedido en la escuela, situación que se especifica en el acta de hechos que se anexa a este oficio, para los fines legales pertinentes. (Texto del Anexo 4 del Protocolo Único; verifica los artículos en tu ejemplar.)',
  },
  {
    id: 'pu-anexo-5',
    title: 'Anexo 5. Carta compromiso de la persona educanda',
    subtitle: 'Protocolo Único, Anexo 5',
    source: { doc: 'PU', at: 'Anexo 5' },
    intro: NOTA,
    sections: [
      {
        title: 'Datos',
        fields: [
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'nombre', label: 'Nombre de la persona educanda' },
          { id: 'grado', label: 'Grado' },
          { id: 'grupo', label: 'Grupo' },
          ...plantel.slice(0, 2),
          { id: 'c1', label: 'Me comprometo a (1)' },
          { id: 'c2', label: 'Me comprometo a (2)' },
          { id: 'c3', label: 'Me comprometo a (3)' },
        ],
      },
    ],
    signatures: ['Persona educanda', 'Madre, padre, persona tutora o cuidadora', 'Persona con funciones de dirección'],
    footer:
      'Reconozco que se me han atribuido conductas que afectan la convivencia escolar y que son contrarias a los valores, normas y Acuerdo Escolar de Convivencia que rigen la vida dentro del plantel. Manifiesto mi compromiso de rectificar mi actitud y mi comportamiento. El cumplimiento de estos compromisos es parte de mi responsabilidad como integrante de la comunidad escolar.',
  },
  {
    id: 'pu-anexo-6',
    title: 'Anexo 6. Carta compromiso de corresponsabilidad familiar',
    subtitle: 'Protocolo Único, Anexo 6',
    source: { doc: 'PU', at: 'Anexo 6' },
    intro: NOTA,
    sections: [
      {
        title: 'Datos',
        fields: [
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'nombre', label: 'Nombre de la madre, padre, persona tutora o cuidadora' },
          { id: 'calidad', label: 'En calidad de', type: 'select', options: ['Madre', 'Padre', 'Persona tutora o cuidadora'] },
          { id: 'nna', label: 'Nombre de la persona educanda' },
          { id: 'grado', label: 'Grado' },
          { id: 'grupo', label: 'Grupo' },
          { id: 'turno', label: 'Turno' },
          ...plantel.slice(0, 2),
          { id: 'medidas', label: 'Medidas específicas acordadas con la familia', type: 'textarea', rows: 3 },
          { id: 'rel', label: 'Relación con la persona educanda' },
          { id: 'tel', label: 'Teléfono de contacto' },
          { id: 'mail', label: 'Correo electrónico' },
        ],
      },
    ],
    signatures: ['Firma de la madre, padre, tutora o cuidadora', 'Testigo: director(a) del plantel', 'Testigo: figura educativa'],
    footer:
      'Me comprometo a: colaborar plenamente con las autoridades educativas escolares; supervisar y orientar la conducta de la niña, niño o adolescente a mi cargo; asistir a las reuniones, talleres o sesiones de orientación familiar que convoque el plantel; reforzar en casa los aprendizajes sobre convivencia pacífica; mantener comunicación constante con las autoridades escolares; apoyar las medidas de seguimiento; y promover actitudes de empatía, respeto y solidaridad.',
  },
  {
    id: 'pu-anexo-7',
    title: 'Anexo 7. Acta de instalación del cuerpo colegiado',
    subtitle: 'Protocolo Único, Anexo 7. Aplicable a acoso escolar y ciberacoso',
    source: { doc: 'PU', at: 'Anexo 7' },
    intro: NOTA,
    sections: [
      {
        title: 'Instalación',
        fields: [
          { id: 'municipio', label: 'Municipio o ciudad' },
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'lugar', label: 'Lugar de reunión' },
          { id: 'direccion', label: 'Persona con funciones de dirección' },
          { id: 'docencia', label: 'Figura educativa con funciones de docencia' },
          { id: 'caso', label: 'Probable caso de', type: 'select', options: ['Acoso escolar', 'Ciberacoso'] },
          { id: 'atribuye', label: 'Que se atribuye a la persona educanda' },
          { id: 'grado', label: 'Grado' },
          { id: 'nivel', label: 'Nivel' },
          { id: 'cierre', label: 'Hora de conclusión', type: 'time' },
        ],
      },
    ],
    signatures: ['Persona con funciones de dirección, nombre y firma', 'Figura educativa con funciones de docencia, nombre y firma'],
    footer:
      'La responsabilidad que asumen como integrantes del cuerpo colegiado tiene vigencia transitoria y temporal únicamente para el conocimiento y atención del probable caso. Las decisiones se tomarán por unanimidad y, en caso de divergencia, la persona con funciones de dirección tiene voto de calidad. Podrán invitarse especialistas, que solo tendrán voz, no voto.',
  },
  {
    id: 'pu-anexo-8',
    title: 'Anexo 8. Registro en bitácora de plantel',
    subtitle: 'Protocolo Único, Anexo 8. Contenido sugerido',
    source: { doc: 'PU', at: 'Anexo 8' },
    intro: NOTA,
    sections: [
      {
        title: 'Registro',
        fields: [
          { id: 'folio', label: 'Folio número' },
          { id: 'fecha', label: 'Fecha', type: 'date' },
          { id: 'localidad', label: 'Localidad, municipio o ciudad' },
          ...plantel.slice(0, 2),
          { id: 'turno', label: 'Turno' },
          { id: 'docente', label: 'Persona docente' },
          { id: 'educanda', label: 'Persona educanda' },
          { id: 'grupo', label: 'Grado y grupo' },
          { id: 'incidente', label: 'Descripción del incidente', type: 'textarea', rows: 5 },
          { id: 'acuerdos', label: 'Acuerdos y compromisos con madres, padres o tutores (si acuden o se les informa)', type: 'textarea', rows: 4 },
        ],
      },
    ],
    signatures: ['Madre, padre o persona tutora, nombre y firma', 'Personal docente, nombre y firma', 'Persona con funciones de dirección o figura educativa, nombre y firma'],
  },
  {
    id: 'pu-anexo-9',
    title: 'Anexo 9. Aviso de privacidad',
    subtitle: 'Protocolo Único, Anexo 9. Se anexa al acta de hechos',
    source: { doc: 'PU', at: 'Anexo 9' },
    intro: NOTA + ' El texto del aviso es el del Protocolo y no se modifica. Lo que se captura es el consentimiento de quien firma.',
    sections: [
      { title: 'Consentimiento', fields: [{ id: 'lugar', label: 'Lugar' }, { id: 'fecha', label: 'Fecha', type: 'date' }, { id: 'nombre', label: 'Nombre de quien otorga el consentimiento' }, { id: 'calidad', label: 'En calidad de', type: 'select', options: ['Madre', 'Padre', 'Persona tutora o cuidadora', 'Otra persona'] }] },
    ],
    signatures: ['Nombre y firma'],
    footer:
      'Texto del Anexo 9. Responsable: Secretaría de Educación y Deporte del Estado de Chihuahua, Avenida Venustiano Carranza 803, 3er piso, Col. Centro, C.P. 31350, Chihuahua, Chih., teléfonos 614 429 3300 ext. 12218 y 12239. Finalidades: garantizar la protección y atención integral de NNA víctimas de violencia conforme al interés superior de la niñez; cumplir los procedimientos del Protocolo Único; generar información institucional para mejorar las políticas públicas; y notificar y compartir los datos pertinentes con las autoridades competentes de protección, justicia y salud. Datos que se recaban: de la madre, padre, tutor o cuidadora, nombre, teléfono, correo y firma; de la persona educanda, nombre, edad, sexo o género, escuela, nivel, situación de salud emocional o física relacionada con los hechos y la información proporcionada en la atención. Datos sensibles: salud física, mental o emocional; origen étnico, discapacidad, situación migratoria o condición especial; y los hechos de acoso escolar, violencia sexual, maltrato o violencia digital. Transferencias: Fiscalía General del Estado, PPNNA, Sistema DIF estatal o municipal, Secretaría de Salud y autoridades educativas locales, municipales y federales, o cualquier otra autoridad competente conforme a la ley. Derechos ARCO, portabilidad y revocación del consentimiento: ante la Unidad de Transparencia de la SEyD, Av. Venustiano Carranza 803, 4° piso, Col. Centro, C.P. 31350, Chihuahua, correo transparenciaseyd@chihuahuaedu.gob.mx, o por la Plataforma Nacional de Transparencia. Las versiones actualizadas del aviso estarán en educacion.chihuahua.gob.mx. Consulta el texto completo en el Anexo 9 del Protocolo.',
  },
];
