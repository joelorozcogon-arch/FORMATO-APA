/**
 * Ruta de actuación del Protocolo Único (PU) para NNA.
 * Cada paso remite al numeral del PU. Texto resumido, no transcrito.
 * Los apartados "figura", "educando", "familia" y "externo" siguen la división que hace el propio PU
 * según a quién se atribuyen los hechos.
 */

export type TipoId = 'acoso' | 'sexual' | 'maltrato' | 'digital';
export type QuienId = 'figura' | 'educando' | 'familia' | 'externo' | 'desconocido';

export interface Tipo {
  id: TipoId;
  nombre: string;
  resumen: string;
  capitulo: string;
  quienes: QuienId[];
}

export const QUIEN_LABEL: Record<QuienId, { titulo: string; texto: string }> = {
  figura: { titulo: 'Una figura educativa del plantel', texto: 'Docente, directivo, supervisor, personal de apoyo o cualquier persona servidora pública de la escuela.' },
  educando: { titulo: 'Otra persona educanda', texto: 'Una alumna o un alumno del mismo plantel o de otro.' },
  familia: { titulo: 'Madre, padre, tutor o familiar', texto: 'Persona del núcleo familiar de la niña, niño o adolescente.' },
  externo: { titulo: 'Persona externa que da un servicio, cuidadora, conocida o vecina', texto: 'No pertenece al plantel, pero tiene trato con la comunidad escolar.' },
  desconocido: { titulo: 'No se sabe quién fue', texto: 'Solo aplica en violencia digital, cuando no hay forma de identificar a la persona.' },
};

export const TIPOS: Tipo[] = [
  {
    id: 'acoso',
    nombre: 'Acoso escolar',
    capitulo: 'PU, segunda parte, capítulo 1',
    resumen: 'Conducta intencional, repetida y con desigualdad de poder entre personas educandas.',
    quienes: ['educando'],
  },
  {
    id: 'sexual',
    nombre: 'Violencia sexual',
    capitulo: 'PU, segunda parte, capítulo 2',
    resumen: 'Cualquier sospecha se informa de inmediato. La escuela no investiga, protege y notifica.',
    quienes: ['figura', 'externo', 'educando', 'familia'],
  },
  {
    id: 'maltrato',
    nombre: 'Maltrato',
    capitulo: 'PU, segunda parte, capítulo 3',
    resumen: 'Maltrato a una niña, niño o adolescente por parte de una persona adulta.',
    quienes: ['figura', 'externo', 'familia'],
  },
  {
    id: 'digital',
    nombre: 'Violencia digital',
    capitulo: 'PU, segunda parte, capítulo 4',
    resumen: 'Ciberacoso y otras conductas en medios digitales. El material se resguarda en el dispositivo original, no en copias.',
    quienes: ['educando', 'figura', 'familia', 'externo', 'desconocido'],
  },
];

export interface Paso {
  t: string;
  src?: string;
  /** Si la acción requiere un formato del Protocolo. */
  anexo?: 3 | 4 | 5 | 6 | 7 | 8;
}

export interface Caso {
  /** Qué pasa al principio de ese caso. */
  alerta?: string;
  notificacion: Paso[];
  intervencion: Paso[];
  canalizacion: Paso[];
  seguimiento: Paso[];
  /** Lo que ese caso pide no hacer y que el PU deja claro. */
  noHacer: string[];
}

const SEG_COMUN: Paso[] = [
  { t: 'Dar seguimiento sistemático y documentado hasta que el caso se resuelva.' },
  { t: 'Reportar en el Sistema Edu+Protocolo.' },
];

const NO_HACER_COMUN = [
  'No pedir que la niña, niño o adolescente cuente los hechos otra vez a cada persona. Su declaración se rinde ante las instancias correspondientes, para evitar la revictimización.',
  'No cuestionar si es verdad lo que dice ni juzgar su conducta.',
  'No dejar de informar. La omisión de una sospecha es una falta de la persona servidora pública.',
];

const CASOS: Record<TipoId, Partial<Record<QuienId, Caso>>> = {
  acoso: {
    educando: {
      alerta:
        'Antes de llamarlo acoso hay que revisar que exista intención, repetición y duración. Si no se cumple, se registra en bitácora y se atiende como conflicto, con diálogo, negociación o mediación.',
      notificacion: [
        { t: 'Informar de inmediato a la persona con funciones de dirección.', src: 'PU 1.4.2' },
        { t: 'Documentar las evidencias que lleguen: testimonios, imágenes, audios o videos.', src: 'PU 1.4.2' },
        { t: 'Dirección convoca a por lo menos una persona con funciones de docencia para integrar el colegiado.', src: 'PU 1.4', anexo: 7 },
        { t: 'Analizar en colegiado si los hechos corresponden a un probable caso de acoso.', src: 'PU 1.4.2' },
        { t: 'Citar a las familias de la víctima y de quien realizó la conducta en reuniones diferentes, no juntas.', src: 'PU 1.4.2' },
        { t: 'Si no es acoso, registrar en bitácora y avisar a las familias.', src: 'PU 1.4.2', anexo: 8 },
      ],
      intervencion: [
        { t: 'Asentar el incidente en el acta de hechos.', src: 'PU 1.4.3.1', anexo: 3 },
        { t: 'Establecer acuerdos con la víctima, con quien ejerció la conducta y con sus familias.', src: 'PU 1.4.3.2' },
        { t: 'Carta compromiso de la persona educanda que realizó la conducta.', src: 'PU 1.4.3.3', anexo: 5 },
        { t: 'Carta compromiso de su madre, padre o tutor.', src: 'PU 1.4.3.4', anexo: 6 },
        { t: 'Definir en colegiado el acompañamiento pedagógico para ambas partes y quién necesita canalización.', src: 'PU 1.4.3.5' },
        { t: 'Definir medidas de salvaguarda y vigilancia para la víctima, para quien ejerció la conducta y para quienes presenciaron.', src: 'PU 1.4.3.6' },
        { t: 'Acciones restaurativas y formativas en la escuela (círculos de diálogo, sesiones de reflexión, talleres).', src: 'PU 1.4.3.7' },
        { t: 'Registrar en bitácora, abrir expediente del caso y reportar en Edu+Protocolo.', src: 'PU 1.4.3.8 a 1.4.3.10', anexo: 8 },
      ],
      canalizacion: [
        { t: 'Gestionar apoyo psicológico, médico o jurídico para la víctima y para quien ejerció la conducta, si hace falta.', src: 'PU 1.4.4' },
        { t: 'Notificar a la PPNNA cuando la persona educanda viva vulnerabilidad en el ámbito familiar o comunitario, por ejemplo omisión de cuidados, violencia familiar o maltrato.', src: 'PU 1.4.4.5', anexo: 4 },
        { t: 'Pedir a las familias las constancias de la atención recibida. Si se niegan, informar por escrito a la PPNNA.', src: 'PU 1.4.4.3' },
      ],
      seguimiento: [
        { t: 'Acompañamiento pedagógico a la víctima, a quien ejerció la conducta y a quienes presenciaron.', src: 'PU 1.4.5' },
        { t: 'Verificar que se cumplan los acuerdos. Si no se cumplen, avisar a la familia. Si la familia incumple, informar a la PPNNA.', src: 'PU 1.4.5' },
        ...SEG_COMUN,
      ],
      noHacer: [
        ...NO_HACER_COMUN,
        'No reunir a las familias de ambas partes en la misma sesión para la primera comunicación.',
        
      ],
    },
  },

  sexual: {
    figura: {
      alerta:
        'Si el hecho está ocurriendo, se llama al 911. La escuela protege a la víctima, notifica y documenta lo que se manifiesta de forma libre, sin recibir ni conservar material sensible. La declaración detallada se rinde ante la FGE o la PPNNA.',
      notificacion: [
        { t: 'Informar de inmediato a dirección. En flagrancia, llamar primero al 911.', src: 'PU 2.4.2.1' },
        { t: 'Si la persona señalada es quien dirige, notificar a supervisión o, si no se puede, a la autoridad educativa inmediata superior.', src: 'PU 2.4.2.1' },
        { t: 'Informar por escrito a la Dirección Jurídica (federalizado) o a la Coordinación Jurídica (estatal).', src: 'PU 2.4.2.1' },
        { t: 'Informar a la Secretaría de Educación y Deporte por la DMC (federalizado) o la UMC (estatal).', src: 'PU 2.4.3.3' },
      ],
      intervencion: [
        { t: 'Proteger de inmediato a la víctima dentro del plantel.', src: 'PU 2.4.1' },
        { t: 'Comunicar a la madre, padre o tutor lo ocurrido.', src: 'PU 2.4.3.1' },
        { t: 'Notificar a la PPNNA y a la FGE.', src: 'PU 2.4.3.1', anexo: 4 },
        { t: 'Orientar a la familia sobre su derecho a denunciar, sobre rendir la declaración únicamente ante FGE o PPNNA, y sobre la atención psicológica, médica y legal que ofrece la PPNNA.', src: 'PU 2.4.3.1' },
        { t: 'Elaborar el acta de hechos procurando no recibir ni conservar material sensible.', src: 'PU 2.4.3.1', anexo: 3 },
        { t: 'Retirar de inmediato a la persona señalada de funciones frente a grupo y de todo contacto con personas educandas. Si es externa, retirarla del plantel.', src: 'PU 2.4.3.1' },
        { t: 'Emitir citatorio para acta administrativa a la persona servidora pública y a su representante sindical, entregado ante dos figuras educativas. Si se niega a recibirlo, se registra.', src: 'PU 2.4.3.1' },
        { t: 'Mantener comunicación directa con la PPNNA. Enviar copia del acta administrativa a Jurídica.', src: 'PU 2.4.3.1' },
        { t: 'Registrar en bitácora, abrir expediente y reportar en Edu+Protocolo.', src: 'PU 2.4.3.1', anexo: 8 },
      ],
      canalizacion: [
        { t: 'Vincular a la víctima y a su familia con la FGE y la PPNNA para acompañamiento y representación en la denuncia.', src: 'PU 2.4.4.1' },
        { t: 'Apoyo psicológico, atención médica y representación jurídica para la víctima y su familia.', src: 'PU 2.4.4.2' },
      ],
      seguimiento: [
        { t: 'Verificar el cumplimiento de las medidas de la PPNNA y mantener los canales de comunicación con ella.', src: 'PU 2.4.5' },
        { t: 'Si se confirman los hechos por parte de una persona servidora pública, se aplican las sanciones que correspondan.', src: 'PU 2.4.5.12' },
        ...SEG_COMUN,
      ],
      noHacer: [
        ...NO_HACER_COMUN,
        'No pedir, recibir ni guardar fotos, videos o capturas de contenido sexual.',
        'No dejar a la persona señalada con grupo mientras se aclara.',
        'No encubrir ni minimizar. Todo acto de omisión o encubrimiento por parte de una figura educativa debe notificarse a la autoridad superior.',
      ],
    },
    educando: {
      alerta: 'Cuando los hechos se atribuyen a otra persona educanda, la PPNNA y la FGE también se notifican. La declaración de ambos se rinde ante ellas.',
      notificacion: [
        { t: 'Informar de inmediato a dirección. En flagrancia, llamar al 911.', src: 'PU 2.4.2.1' },
        { t: 'Notificar a la PPNNA y a la FGE.', src: 'PU 2.4.3.2', anexo: 4 },
        { t: 'Informar a la SEyD por la DMC o la UMC.', src: 'PU 2.4.3.3' },
      ],
      intervencion: [
        { t: 'Proteger de inmediato la integridad de la víctima.', src: 'PU 2.4.3.2' },
        { t: 'Vigilar a la persona educanda a quien se atribuye la conducta.', src: 'PU 2.4.3.2' },
        { t: 'Informar por separado a las familias de ambas partes sobre la notificación a PPNNA y FGE, las acciones de protección y vigilancia, y la importancia de declarar ante esas instancias.', src: 'PU 2.4.3.2' },
        { t: 'Elaborar el acta de hechos con manifestaciones libres y espontáneas de la víctima, de la persona señalada y de testigos, sin recibir ni resguardar material sensible.', src: 'PU 2.4.3.2', anexo: 3 },
        { t: 'Abrir canales de comunicación con la PPNNA.', src: 'PU 2.4.3.2' },
        { t: 'Registrar en bitácora, abrir expediente y reportar en Edu+Protocolo.', src: 'PU 2.4.3.2', anexo: 8 },
      ],
      canalizacion: [
        { t: 'Vincular a la víctima y a su familia con FGE y PPNNA.', src: 'PU 2.4.4.1' },
        { t: 'Apoyo psicológico, médico y representación legal para la persona educanda a quien se atribuyen los hechos.', src: 'PU 2.4.4.3' },
      ],
      seguimiento: [
        { t: 'Coadyuvar en acuerdos entre las familias y dejarlos por escrito.', src: 'PU 2.4.5.13' },
        ...SEG_COMUN,
      ],
      noHacer: [...NO_HACER_COMUN, 'No pedir ni guardar material sensible.'],
    },
    familia: {
      alerta: 'Si la persona señalada es de la familia, no se avisa primero a esa familia. Se contacta a un familiar adulto distinto en quien la víctima confíe.',
      notificacion: [
        { t: 'Notificar de inmediato a la PPNNA y a la FGE, por escrito, vía electrónica, teléfono o presencial. Si es por escrito, se anexa el acta de hechos.', src: 'PU 2.4.3.3', anexo: 4 },
        { t: 'Informar a supervisión o, si no hay, a la autoridad educativa superior.', src: 'PU 2.4.2.2' },
        { t: 'Informar a la SEyD por la DMC o la UMC.', src: 'PU 2.4.3.3' },
      ],
      intervencion: [
        { t: 'Contactar a un familiar mayor de edad que la víctima reconozca como red de apoyo y que no sea la persona señalada.', src: 'PU 2.4.3.3' },
        { t: 'Informarle de la notificación, de la protección y vigilancia a cargo de la PPNNA, de que la declaración se rinde solo ante la autoridad y de la atención que ofrece la PPNNA.', src: 'PU 2.4.3.3' },
        { t: 'Elaborar el acta de hechos.', src: 'PU 2.4.3.3', anexo: 3 },
        { t: 'Enviar copia del acta de hechos a Jurídica (federalizado) o Coordinación Jurídica (estatal).', src: 'PU 2.4.3.3' },
        { t: 'Registrar en bitácora, abrir expediente y reportar en Edu+Protocolo.', src: 'PU 2.4.3.3', anexo: 8 },
      ],
      canalizacion: [
        { t: 'Vincular a la víctima y a su red de apoyo con FGE y PPNNA para acompañamiento y representación.', src: 'PU 2.4.4.1' },
        { t: 'Apoyo psicológico, médico y representación jurídica.', src: 'PU 2.4.4.2' },
      ],
      seguimiento: [{ t: 'Mantener comunicación con la PPNNA y verificar que se cumplan las medidas que emita.', src: 'PU 2.4.5' }, ...SEG_COMUN],
      noHacer: [...NO_HACER_COMUN],
    },
    externo: {
      alerta: 'Persona externa al plantel que da un servicio en la escuela. El PU la trata igual que a una figura educativa para efectos de notificación e intervención y exige retirarla del plantel.',
      notificacion: [
        { t: 'Informar de inmediato a dirección. En flagrancia, 911.', src: 'PU 2.4.2.1' },
        { t: 'Informar por escrito a Jurídica (federalizado) o Coordinación Jurídica (estatal).', src: 'PU 2.4.2.1' },
        { t: 'Informar a la SEyD por la DMC o la UMC.', src: 'PU 2.4.3.3' },
      ],
      intervencion: [
        { t: 'Proteger a la víctima y comunicar a su madre, padre o tutor.', src: 'PU 2.4.3.1' },
        { t: 'Notificar a la PPNNA y a la FGE.', src: 'PU 2.4.3.1', anexo: 4 },
        { t: 'Retirar a la persona externa del plantel.', src: 'PU 2.4.3.1' },
        { t: 'Orientar a la familia sobre su derecho a denunciar y declarar únicamente ante FGE o PPNNA.', src: 'PU 2.4.3.1' },
        { t: 'Acta de hechos sin recibir ni conservar material sensible.', src: 'PU 2.4.3.1', anexo: 3 },
        { t: 'Bitácora, expediente y Edu+Protocolo.', src: 'PU 2.4.3.1', anexo: 8 },
      ],
      canalizacion: [{ t: 'Vincular con FGE y PPNNA y gestionar apoyo psicológico, médico y jurídico.', src: 'PU 2.4.4' }],
      seguimiento: SEG_COMUN,
      noHacer: [...NO_HACER_COMUN, 'No permitir que la persona vuelva a entrar al plantel mientras avanzan las investigaciones.'],
    },
  },

  maltrato: {
    figura: {
      alerta:
        'Dirección avisa a supervisión y a la familia. Supervisión notifica a la Autoridad Educativa Local y da vista a la PPNNA, que decide si se remite a la FGE.',
      notificacion: [
        { t: 'Cualquier persona informa a dirección. Dirección avisa a supervisión y a la madre, padre o tutor.', src: 'PU 3.4.2' },
        { t: 'Supervisión notifica a la Autoridad Educativa Local y da vista a la PPNNA, por teléfono, correo, presencial u oficio.', src: 'PU 3.4.2', anexo: 4 },
        { t: 'Si no hay supervisión o la persona señalada es supervisión, notificar a la Autoridad Educativa Local. Si es dirección, notificar a supervisión.', src: 'PU 3.4.2' },
        { t: 'La notificación lleva fecha, lugar, hechos, personas (cuidando la confidencialidad de la víctima) y medidas de protección.', src: 'PU 3.4.2' },
      ],
      intervencion: [
        { t: 'Proteger de inmediato a la niña, niño o adolescente.', src: 'PU 3.4.3.1' },
        { t: 'Redactar el acta de hechos con las manifestaciones libres y espontáneas de la víctima, la familia y testigos.', src: 'PU 3.4.3.1', anexo: 3 },
        { t: 'Retirar de inmediato a la figura educativa del grupo y del contacto con NNA.', src: 'PU 3.4.3.1' },
        { t: 'Informar a la familia de su derecho a denunciar ante la PPNNA y la FGE, y sensibilizarla para que declare solo ante esas instancias.', src: 'PU 3.4.3.1' },
        { t: 'Acta administrativa con supervisión, dirección, representante sindical, testigos y la persona señalada. Si no asiste, se levanta igual con las demás personas.', src: 'PU 3.4.3.1' },
        { t: 'Si supervisión o dirección están involucradas, el acta se levanta ante la autoridad inmediata superior.', src: 'PU 3.4.3.1' },
        { t: 'Persona externa señalada: retirarla del plantel mientras dure la investigación.', src: 'PU 3.4.3.1' },
        { t: 'Copia del acta administrativa a Jurídica o Coordinación Jurídica, expediente, bitácora y Edu+Protocolo.', src: 'PU 3.4.3.1', anexo: 8 },
      ],
      canalizacion: [{ t: 'Vincular a la víctima y a su familia con la PPNNA. La PPNNA decide si el caso pasa a la FGE.', src: 'PU 3.4.2 y 3.4.4' }],
      seguimiento: [
        { t: 'Si la FGE o la PPNNA informan que los hechos no son delito: registrar la resolución y las medidas de la PPNNA en bitácora, atender esas medidas y establecer acuerdos con la familia.', src: 'PU 3.4.3.2' },
        ...SEG_COMUN,
      ],
      noHacer: [...NO_HACER_COMUN, 'No dejar a la figura educativa señalada frente a grupo mientras se aclara.'],
    },
    externo: {
      notificacion: [
        { t: 'Informar a dirección, que avisa a supervisión y a la familia.', src: 'PU 3.4.2' },
        { t: 'Supervisión notifica a la Autoridad Educativa Local y da vista a la PPNNA.', src: 'PU 3.4.2', anexo: 4 },
      ],
      intervencion: [
        { t: 'Retirar a la persona externa del plantel y evitar que regrese mientras avanzan las investigaciones.', src: 'PU 3.4.3.1' },
        { t: 'Informar a la familia las medidas de protección que se tomarán.', src: 'PU 3.4.3.1' },
        { t: 'Acta de hechos, expediente, bitácora y Edu+Protocolo.', src: 'PU 3.4.3.1', anexo: 3 },
        { t: 'Coadyuvar con las instancias en el esclarecimiento.', src: 'PU 3.4.3.1' },
      ],
      canalizacion: [{ t: 'Vincular con la PPNNA, que decide si pasa a la FGE.', src: 'PU 3.4.2' }],
      seguimiento: SEG_COMUN,
      noHacer: NO_HACER_COMUN,
    },
    familia: {
      alerta: 'Si la persona señalada es de la familia, se contacta a un familiar adulto distinto, en quien la víctima confíe.',
      notificacion: [
        { t: 'Dirección avisa a supervisión. Supervisión notifica a la Autoridad Educativa Local y da vista a la PPNNA.', src: 'PU 3.4.2', anexo: 4 },
        { t: 'No se avisa a la persona señalada. Se acude a la persona adulta de la red de apoyo de la víctima.', src: 'PU 3.4.2' },
      ],
      intervencion: [
        { t: 'Acta de hechos con manifestaciones libres y espontáneas de la víctima y testigos.', src: 'PU 3.4.3.3', anexo: 3 },
        { t: 'Contactar a un familiar adulto distinto a la persona señalada y explicarle la notificación a PPNNA, la protección y vigilancia a su cargo, la declaración solo ante autoridad competente, la asesoría de la PPNNA y el derecho a denunciar ante la FGE.', src: 'PU 3.4.3.3' },
        { t: 'Establecer canales de comunicación con la PPNNA y coadyuvar con las instancias.', src: 'PU 3.4.3.3' },
        { t: 'Bitácora, expediente y Edu+Protocolo.', src: 'PU 3.4.3.3', anexo: 8 },
      ],
      canalizacion: [{ t: 'Vinculación con la PPNNA para protección, atención psicológica, médica y jurídica.', src: 'PU 3.4.3.3' }],
      seguimiento: SEG_COMUN,
      noHacer: [...NO_HACER_COMUN],
    },
  },

  digital: {
    educando: {
      alerta: 'El material se revisa de forma discreta en el dispositivo original. No se hacen copias ni se comparte.',
      notificacion: [
        { t: 'Informar de inmediato a dirección.', src: 'PU 4.4' },
        { t: 'Comunicar a la familia de la posible víctima y notificar a la PPNNA y a la FGE.', src: 'PU 4.4.3.2', anexo: 4 },
        { t: 'Informar a la SEyD por la DMC o la UMC.', src: 'PU 4.4.3.6' },
      ],
      intervencion: [
        { t: 'Redactar el acta de hechos con los testimonios de la víctima, su familia y testigos.', src: 'PU 4.4.3.2', anexo: 3 },
        { t: 'Revisar el contenido de forma discreta, sin resguardar copias. Se queda en el dispositivo original y se entrega solo a las autoridades competentes.', src: 'PU 4.4.3.2' },
        { t: 'Abrir expediente, registrar en bitácora y reportar en Edu+Protocolo.', src: 'PU 4.4.3.2', anexo: 8 },
      ],
      canalizacion: [
        { t: 'Orientar a la familia para denunciar ante la FGE y presentar la evidencia en los dispositivos originales, para que la Unidad de Policía Cibernética baje el contenido.', src: 'PU 4.4.4.5' },
        { t: 'Gestionar apoyo psicológico, médico y representación legal para ambas partes.', src: 'PU 4.4.4.1' },
      ],
      seguimiento: [
        { t: 'Acompañamiento pedagógico a la víctima, a quien realizó la conducta y a quienes presenciaron.', src: 'PU 4.4.5.1' },
        { t: 'Verificar acuerdos de la persona educanda. Si incumple, avisar a la familia. Si la familia incumple, informar a la PPNNA.', src: 'PU 4.4.5.4 a 4.4.5.6' },
        ...SEG_COMUN,
      ],
      noHacer: [...NO_HACER_COMUN, 'No sacar capturas ni reenviar el material a otras personas, ni siquiera para pedir opinión.'],
    },
    figura: {
      alerta: 'Hay que retirar a la figura educativa de la atención frente a grupo. El acta administrativa exige citatorio con al menos 72 horas de anticipación.',
      notificacion: [
        { t: 'Si la persona señalada es dirección o supervisión, notificar a la autoridad educativa inmediata superior.', src: 'PU 4.4.3.3' },
        { t: 'Comunicar a la familia y notificar a la PPNNA y a la FGE.', src: 'PU 4.4.3.3', anexo: 4 },
        { t: 'Informar a la SEyD por la DMC o la UMC.', src: 'PU 4.4.3.6' },
      ],
      intervencion: [
        { t: 'Retirar de inmediato a la persona de la atención frente a grupo y del contacto con educandos, respetando sus derechos.', src: 'PU 4.4.3.3' },
        { t: 'Orientar a la familia para que la víctima declare solo ante las instancias.', src: 'PU 4.4.3.3' },
        { t: 'Redactar el acta de hechos.', src: 'PU 4.4.3.3', anexo: 3 },
        { t: 'Revisar el contenido de forma discreta, sin copias. Queda en el dispositivo original.', src: 'PU 4.4.3.3' },
        { t: 'Notificar a la figura señalada, y a su representante sindical si lo tiene, con al menos 72 horas de anticipación, fecha, hora y lugar del acta administrativa.', src: 'PU 4.4.3.3' },
        { t: 'Instrumentar el acta administrativa. Si la autoridad escolar está involucrada, se hace ante la autoridad inmediata superior, el representante sindical y testigos.', src: 'PU 4.4.3.3' },
        { t: 'Enviar copia del acta a la Dirección Jurídica (federalizado) o Coordinación Jurídica (estatal).', src: 'PU 4.4.3.3' },
        { t: 'Abrir expediente, registrar en bitácora y reportar en Edu+Protocolo.', src: 'PU 4.4.3.3', anexo: 8 },
      ],
      canalizacion: [{ t: 'Orientar a la familia para denunciar ante la FGE y presentar la evidencia desde los dispositivos originales ante la Unidad de Policía Cibernética.', src: 'PU 4.4.4.5' }],
      seguimiento: SEG_COMUN,
      noHacer: [...NO_HACER_COMUN, 'No guardar capturas ni copias del material.'],
    },
    familia: {
      alerta: 'Si el hecho viene del núcleo familiar, se contacta a un familiar distinto de quien se señala.',
      notificacion: [
        { t: 'Comunicar a la madre, padre o tutor cuando corresponda y notificar a la PPNNA y a la FGE.', src: 'PU 4.4.3.4', anexo: 4 },
        { t: 'Informar a la SEyD por la DMC o la UMC.', src: 'PU 4.4.3.6' },
      ],
      intervencion: [
        { t: 'Contactar a un familiar adulto que la víctima señale como red de apoyo, distinto de quien se atribuyen los hechos.', src: 'PU 4.4.3.4' },
        { t: 'Orientarlo para evitar la revictimización.', src: 'PU 4.4.3.4' },
        { t: 'Acta de hechos con testimonios de la víctima, el familiar de apoyo y testigos. Revisar el contenido sin resguardar copias.', src: 'PU 4.4.3.4', anexo: 3 },
        { t: 'Bitácora, expediente y Edu+Protocolo.', src: 'PU 4.4.3.4', anexo: 8 },
      ],
      canalizacion: [{ t: 'Denuncia ante la FGE y Unidad de Policía Cibernética, con evidencia en los dispositivos originales.', src: 'PU 4.4.4.5' }],
      seguimiento: SEG_COMUN,
      noHacer: [...NO_HACER_COMUN],
    },
    externo: {
      alerta: 'Cuidadora, persona conocida, vecina o quien da un servicio sin ser del plantel.',
      notificacion: [
        { t: 'Comunicar a la familia y notificar a la PPNNA y a la FGE.', src: 'PU 4.4.3.5', anexo: 4 },
        { t: 'Informar a la SEyD por la DMC o la UMC.', src: 'PU 4.4.3.6' },
      ],
      intervencion: [
        { t: 'Orientar a la familia para que la víctima declare solo ante las instancias.', src: 'PU 4.4.3.5' },
        { t: 'Acta de hechos y revisión discreta del material, sin copias.', src: 'PU 4.4.3.5', anexo: 3 },
        { t: 'Remitir copias del acta a las instancias correspondientes.', src: 'PU 4.4.3.5' },
        { t: 'Bitácora, expediente y Edu+Protocolo.', src: 'PU 4.4.3.5', anexo: 8 },
      ],
      canalizacion: [{ t: 'Denuncia ante la FGE y la Unidad de Policía Cibernética.', src: 'PU 4.4.4.5' }],
      seguimiento: SEG_COMUN,
      noHacer: NO_HACER_COMUN,
    },
    desconocido: {
      alerta: 'Si no se confirma violencia digital ni otra conducta reprochable, se da por concluida la instancia y se registra.',
      notificacion: [
        { t: 'Comunicar a la familia y notificar a la PPNNA cuando haya sido el caso, y a la FGE para esclarecer los hechos.', src: 'PU 4.4.3.6', anexo: 4 },
        { t: 'Informar a la SEyD por la DMC o la UMC.', src: 'PU 4.4.3.6' },
      ],
      intervencion: [
        { t: 'Documentar el incidente en acta de hechos con los testimonios disponibles.', src: 'PU 4.4.3.6', anexo: 3 },
        { t: 'Revisar el contenido de forma discreta, sin copias ni difusión.', src: 'PU 4.4.3.6' },
        { t: 'Orientar a la familia para que la víctima declare solo ante las instancias.', src: 'PU 4.4.3.6' },
        { t: 'Bitácora, expediente y Edu+Protocolo.', src: 'PU 4.4.3.6', anexo: 8 },
      ],
      canalizacion: [{ t: 'Denuncia ante la FGE y Unidad de Policía Cibernética, con evidencia en dispositivos originales.', src: 'PU 4.4.4.5' }],
      seguimiento: SEG_COMUN,
      noHacer: [...NO_HACER_COMUN],
    },
  },
};

export function getCaso(tipo: TipoId, quien: QuienId): Caso | undefined {
  return CASOS[tipo][quien];
}

export const ANEXOS_PU: Record<number, { nombre: string; para: string }> = {
  3: { nombre: 'Anexo 3. Acta de hechos', para: 'Asentar lo ocurrido con las manifestaciones libres y espontáneas de las personas involucradas.' },
  4: { nombre: 'Anexo 4. Oficio de notificación a PPNNA y FGE', para: 'Dar vista a la Procuraduría de Protección de Niñas, Niños y Adolescentes.' },
  5: { nombre: 'Anexo 5. Carta compromiso de la persona educanda', para: 'Compromiso de rectificar la conducta y cumplir los acuerdos del colegiado.' },
  6: { nombre: 'Anexo 6. Carta compromiso de madre, padre o tutor', para: 'Compromiso de cumplir los acuerdos establecidos por el colegiado.' },
  7: { nombre: 'Anexo 7. Acta de instalación del cuerpo colegiado', para: 'Se integra de forma temporal para el caso, en acoso escolar y ciberacoso. Dirección tiene voto de calidad.' },
  8: { nombre: 'Anexo 8. Registro en bitácora', para: 'Registro de incidentes, acuerdos y resoluciones.' },
  9: { nombre: 'Anexo 9. Aviso de privacidad', para: 'Se anexa al acta de hechos. Protege los datos personales y sensibles de las personas involucradas.' },
};

export const DERECHOS = [
  {
    rol: 'Cualquier persona involucrada',
    items: [
      'Trato con respeto y cortesía, sin exclusión ni restricción arbitraria.',
      'Orientación sobre los procedimientos aplicables.',
      'Protección de su identidad y datos personales.',
      'Debido proceso: imparcialidad, plazos establecidos, sin dilaciones injustificadas.',
    ],
  },
  {
    rol: 'La persona considerada víctima',
    items: [
      'Asesoría jurídica e información sobre sus derechos. Se le orienta sobre las instituciones que pueden acompañarla.',
      'Información sobre la intervención de la PPNNA.',
      'No ser criminalizada ni juzgada por su comportamiento, ni que se dude de la veracidad de los hechos.',
      'Medidas de protección en el plantel durante la jornada escolar.',
      'Presentar testigos y pruebas ante las instancias competentes.',
      'Ser acompañada por su madre, padre, tutor o por la persona adulta que identifique como su red de apoyo.',
    ],
  },
  {
    rol: 'La persona señalada de la conducta',
    items: [
      'Trato con respeto y presunción de inocencia.',
      'Rendir su declaración desde que se le informan los hechos.',
      'Información oportuna y clara sobre los hechos y sus derechos, resguardando lo reservado, confidencial o sensible.',
      'Acceso a la información que solicite, conforme a la normativa.',
    ],
  },
  {
    rol: 'La figura educativa señalada',
    items: [
      'Presunción de inocencia y trato con respeto.',
      'Notificación personal con al menos 72 horas de anticipación de fecha, hora y lugar del acta administrativa.',
      'Presentar pruebas y alegatos, y que se asienten en el acta.',
      'Acta con supervisión, dirección, representante sindical (si lo tiene) y testigos de cargo y descargo.',
      'Actas separadas con la niña, niño o adolescente agraviado, para evitar la revictimización.',
    ],
  },
];

/** Índice plano para el buscador. */
export function indexRuta(): { texto: string; donde: string; to: string; src?: string }[] {
  const out: { texto: string; donde: string; to: string; src?: string }[] = [];
  for (const t of TIPOS) {
    for (const q of t.quienes) {
      const c = CASOS[t.id][q];
      if (!c) continue;
      const to = `/ruta?tipo=${t.id}&quien=${q}`;
      const donde = `${t.nombre}, ${QUIEN_LABEL[q].titulo.toLowerCase()}`;
      for (const k of ['notificacion', 'intervencion', 'canalizacion', 'seguimiento'] as const) {
        for (const p of c[k]) out.push({ texto: p.t, donde: `${donde} (${k})`, to, src: p.src });
      }
    }
  }
  return out;
}
