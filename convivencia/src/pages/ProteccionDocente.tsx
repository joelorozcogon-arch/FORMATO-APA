import { useMemo, useState } from 'react';
import { Acc, Callout, Crumb, Src, Steps } from '../components/ui';
import { recomendar, SITUACIONES, type Respuestas } from '../lib/ppd';
import { addBusinessDays, formatLong } from '../lib/plazos';

const TABS = [
  ['orientar', 'Qué me corresponde'],
  ['procedimientos', 'Los tres procedimientos'],
  ['derechos', 'Derechos y prevención'],
  ['atencion', 'Atención y seguimiento'],
  ['recurso', 'Recurso y plazos'],
  ['organos', 'Quién interviene'],
] as const;
type Tab = (typeof TABS)[number][0];

export function ProteccionDocente({ tab }: { tab?: string }) {
  const active: Tab = (TABS.find((t) => t[0] === tab)?.[0] ?? 'orientar') as Tab;
  return (
    <>
      <Crumb items={[{ label: 'Inicio', to: '/' }, { label: 'Protección docente' }]} />
      <h1>Protección docente</h1>
      <p>
        Acuerdo 142/2026. Aplica a todo el personal del sistema educativo de Chihuahua, docente, directivo, administrativo, técnico y de apoyo, sin importar
        categoría, antigüedad o tipo de contratación, cuando la agresión, el acoso o la amenaza tienen relación con su función.
      </p>
      <div className="chips" role="tablist" aria-label="Secciones">
        {TABS.map(([id, label]) => (
          <a key={id} role="tab" aria-selected={id === active} href={`#/docente/${id}`} className={`chip ${id === active ? 'on' : ''}`} style={{ textDecoration: 'none' }}>
            {label}
          </a>
        ))}
      </div>
      {active === 'orientar' && <Orientar />}
      {active === 'procedimientos' && <Procedimientos />}
      {active === 'derechos' && <Derechos />}
      {active === 'atencion' && <Atencion />}
      {active === 'recurso' && <Recurso />}
      {active === 'organos' && <Organos />}
    </>
  );
}

function Orientar() {
  const [r, setR] = useState<Respuestas>({ relacionConFuncion: null, situacion: null });
  const res = useMemo(() => recomendar(r), [r]);
  return (
    <>
      <Callout kind="danger" title="Si hay peligro ahora">
        <p>
          Ponte a salvo y pide ayuda de inmediato a tu autoridad escolar y a los servicios de emergencia (911). Este Protocolo no sustituye a la seguridad pública ni a la
          procuración de justicia; las autoridades educativas no ejercen esas funciones (Considerando quinto).
        </p>
      </Callout>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>1. ¿Lo que pasó tiene relación con tu función educativa?</h2>
        <div className="chips">
          <button className="chip" aria-pressed={r.relacionConFuncion === true} onClick={() => setR({ ...r, relacionConFuncion: true })}>Sí, por mi trabajo</button>
          <button className="chip" aria-pressed={r.relacionConFuncion === false} onClick={() => setR({ relacionConFuncion: false, situacion: null })}>No, es un asunto personal</button>
        </div>
        {r.relacionConFuncion && (
          <>
            <h2>2. ¿Qué describe mejor tu situación?</h2>
            {(['urgente', 'no_urgente', 'legal'] as const).map((g) => (
              <div key={g}>
                <h3>{g === 'urgente' ? 'Riesgo grave o inminente' : g === 'no_urgente' ? 'Riesgo que no exige respuesta inmediata' : 'Acciones legales o quejas en tu contra'}</h3>
                <div className="grid">
                  {SITUACIONES.filter((s) => s.group === g).map((s) => (
                    <label key={s.id} className="card" style={{ display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer', padding: 12 }}>
                      <input type="radio" name="sit" checked={r.situacion === s.id} onChange={() => setR({ ...r, situacion: s.id })} style={{ marginTop: 5 }} />
                      <span>{s.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
      {res?.tipo === 'no_aplica' && <Callout kind="warn" title="Este Protocolo no aplica">{res.motivo}</Callout>}
      {res && res.tipo !== 'no_aplica' && <Resultado tipo={res.tipo} />}
      <Callout kind="info" title="Importante">
        <p>
          Esta orientación resume los supuestos del Acuerdo 142. La determinación final es del Comité Técnico, y puedes activar más de un procedimiento a la vez cuando las
          circunstancias lo requieran (Capítulo quinto).
        </p>
      </Callout>
    </>
  );
}

function Resultado({ tipo }: { tipo: 'cautelar' | 'ordinario' | 'denuncias' }) {
  const info = {
    cautelar: {
      title: 'Procedimiento cautelar',
      kind: 'danger' as const,
      lead: 'Se activa sin evaluación técnica previa. Busca proteger de inmediato tu integridad física y psicológica.',
      steps: [
        { title: 'Presenta la solicitud al Comité Técnico por el medio que tengas', body: <p>Teléfono, mensaje de texto, correo o cualquier otro medio disponible. Si no puedes hacerlo, otra persona puede solicitarla y el Comité te contactará de inmediato para que la ratifiques.</p>, src: { doc: 'PPD' as const, at: '5.1.2' } },
        { title: 'Incluye lo mínimo', body: <ul><li>Nombre completo, CCT, número de empleado y zona escolar.</li><li>Descripción de los hechos.</li><li>Origen o fuente del riesgo, si la conoces.</li><li>Datos de contacto para notificaciones.</li><li>Pruebas disponibles, o indica cuáles puede recabar el Comité.</li></ul>, src: { doc: 'PPD' as const, at: '5.1.2' } },
        { title: 'Si no hay señal o el acceso es difícil', body: <p>Presenta la solicitud, verbal o escrita, ante la supervisión de zona o la jefatura de sector. Ellas son el enlace y deben transmitirla al Comité Técnico en no más de 24 horas.</p>, when: 'Máximo 24 horas', src: { doc: 'PPD' as const, at: '5.1.2' } },
        { title: 'Qué hace el Comité al recibirla', body: <ul><li>Activa las medidas cautelares con la brevedad que exija el caso.</li><li>Avisa en simultáneo a la Fiscalía para la evaluación formal de riesgo.</li><li>Puede pedir a la SSPE acciones de prevención.</li><li>Mantiene las medidas hasta recibir el dictamen de riesgo o hasta que desaparezcan las causas, lo que ocurra primero.</li></ul>, src: { doc: 'PPD' as const, at: '5.1.3' } },
      ],
    },
    ordinario: {
      title: 'Procedimiento ordinario',
      kind: 'warn' as const,
      lead: 'Parte de una evaluación formal del nivel de riesgo. Solo tú, como persona trabajadora de la educación, puedes solicitarlo.',
      steps: [
        { title: 'Presenta la solicitud por escrito al Comité Técnico', body: <ul><li>Nombre completo, CCT, número de empleado y zona escolar.</li><li>Descripción de los hechos.</li><li>Origen o fuente del riesgo, si la conoces.</li><li>Datos de contacto para notificaciones.</li><li>Elementos de convicción disponibles, o indica cuáles puede recabar el Comité.</li></ul>, src: { doc: 'PPD' as const, at: '5.2.2' } },
        { title: 'El Comité pide a la Fiscalía evaluar el riesgo y recibe el dictamen', src: { doc: 'PPD' as const, at: '5.2.3' } },
        { title: 'Las medidas se acuerdan contigo', body: <p>El Comité analiza el dictamen, define alcance y temporalidad de las medidas y las consensúa contigo. Hay seguimiento y ajuste periódico hasta que el riesgo se extinga.</p>, src: { doc: 'PPD' as const, at: '5.2.3' } },
        { title: 'Tu trabajo no se suspende', body: <p>Presentar la solicitud no suspende tus actividades laborales, salvo que el Comité lo determine como medida de protección y siguiendo las reglas de movilidad de adscripción vigentes.</p>, src: { doc: 'PPD' as const, at: '5.2.1' } },
      ],
    },
    denuncias: {
      title: 'Procedimiento ante denuncias infundadas, maliciosas o sin sustento',
      kind: 'info' as const,
      lead: 'Es acompañamiento institucional cuando eres la persona señalada en una queja, denuncia, demanda civil o laboral que carece de fundamento o se usó como presión o represalia.',
      steps: [
        { title: 'Presenta la solicitud por escrito al Comité Técnico', body: <ul><li>Nombre completo, CCT, número de empleado y zona escolar.</li><li>Descripción de los hechos.</li><li>Copia del documento con el que se ejerce la acción legal en tu contra.</li><li>Datos de contacto para notificaciones.</li></ul>, src: { doc: 'PPD' as const, at: '5.3.2' } },
        { title: 'Si se admite, el Comité activa de inmediato', body: <ul><li>Canalización al Área de Mediación para orientación jurídica inicial gratuita.</li><li>Evaluación de procedencia de medidas cautelares por la Fiscalía.</li><li>Comunicado institucional, si el Comité determina que la denuncia cae en alguna categoría, sin prejuzgar los hechos.</li><li>Canalización al Instituto de Defensoría Pública y, en su caso, a la Fiscalía cuando haya probable delito en tu perjuicio.</li></ul>, src: { doc: 'PPD' as const, at: '5.3.3' } },
        { title: 'Solo si eres la persona señalada', body: <p>El acompañamiento se otorga exclusivamente cuando la persona trabajadora de la educación es sujeto pasivo de la acción.</p>, src: { doc: 'PPD' as const, at: '5.3.2' } },
      ],
    },
  }[tipo];
  return (
    <Callout kind={info.kind} title={`Te corresponde orientarte por: ${info.title}`}>
      <p>{info.lead}</p>
      <Steps items={info.steps} />
      <div className="btnrow noprint"><a className="btn" href="#/formatos/solicitud-proteccion">Preparar mi solicitud</a></div>
    </Callout>
  );
}

function Procedimientos() {
  return (
    <>
      <p>El sistema tiene tres procedimientos distintos. Activar uno no excluye activar otro al mismo tiempo (Capítulo quinto).</p>
      <Acc open title="5.1 Cautelar, para riesgo grave o inminente">
        <p>Salvaguarda de inmediato la integridad física y psicológica. <strong>Se activa sin evaluación técnica previa</strong> cuando se presenta alguno de estos supuestos:</p>
        <ol>
          <li>Agresión física o tentativa, dentro o fuera del centro educativo, relacionada con la función docente.</li>
          <li>Amenaza directa, expresa o tácita, contra la integridad física o la vida, vinculada con el ejercicio de funciones.</li>
          <li>Actos de acoso que generen riesgo real e inminente para la integridad de la persona.</li>
          <li>Vulnerabilidad extrema por conflictos comunitarios, sociales o de seguridad pública en la zona de adscripción.</li>
          <li>Cualquier otro supuesto que, a juicio del Comité Técnico, represente peligro inminente y grave que no admita demora.</li>
        </ol>
        <h3>Medidas cautelares que puede adoptar o solicitar el Comité <Src doc="PPD" at="5.1.4" /></h3>
        <ul>
          <li>Restricción de contacto, incluso digital, cuando el riesgo proviene de otra persona trabajadora de la educación.</li>
          <li>Resguardo preventivo: reubicación temporal o funciones técnico-administrativas fuera del entorno de conflicto, con salario, prestaciones y adscripción original garantizados.</li>
          <li>Acompañamiento en traslados, en coordinación con seguridad pública.</li>
          <li>Ajustes operativos de horarios, grupos o dinámicas escolares.</li>
          <li>Protección digital: gestión ante las instancias competentes para frenar acoso o difamación y preservar evidencia.</li>
          <li>Comunicado institucional a petición de parte, sin prejuzgar los hechos.</li>
        </ul>
        <Callout kind="ok" title="Límites a favor de la persona">
          <p>Las medidas son provisionales y proporcionales, y se adoptan <strong>previo acuerdo con la persona beneficiaria</strong>. El resguardo preventivo o la reubicación nunca pueden usarse como presión para que abandone el procedimiento.</p>
        </Callout>
      </Acc>
      <Acc title="5.2 Ordinario, para riesgo que no es inmediato">
        <p>Solo lo solicita la persona trabajadora de la educación. Procede cuando:</p>
        <ol>
          <li>Reporta un riesgo ligado a su labor que no es inminente, pero sí una amenaza real, persistente o escalable.</li>
          <li>Hay indicios de acoso, presiones indebidas o intimidación sin agresión directa concretada.</li>
          <li>Hubo un procedimiento cautelar y se requiere darle continuidad.</li>
          <li>El Comité, tras evaluar el riesgo, considera que amerita medidas no urgentes.</li>
        </ol>
        <p>La solicitud es siempre por escrito. El Comité pide a la Fiscalía la evaluación formal, recibe el dictamen y consensúa las medidas con la persona.</p>
      </Acc>
      <Acc title="5.3 Ante denuncias infundadas, maliciosas o sin sustento">
        <p>Reconoce que el uso indebido de acciones legales contra una persona trabajadora de la educación es en sí una forma de agresión. Tres categorías, que no se excluyen entre sí:</p>
        <ul>
          <li><strong>Infundada.</strong> Los hechos, aun siendo ciertos, no constituyen conducta ilícita o no son atribuibles a la persona.</li>
          <li><strong>Maliciosa.</strong> Se presentó sabiendo que era falsa o para causar daño o represalia.</li>
          <li><strong>Sin sustento.</strong> No tiene elementos mínimos para acreditar los hechos, o son vagos, genéricos o no verificables.</li>
        </ul>
        <Callout kind="warn" title="Ojo con el equilibrio">
          <p>El mismo Protocolo establece que su aplicación no desplaza la protección de niñas, niños y adolescentes; ambas obligaciones son concurrentes (Acuerdo 142, numeral 2.1, punto 9). Que una queja sea “infundada” lo determina el Comité Técnico, no la persona señalada.</p>
        </Callout>
      </Acc>
      <Callout kind="info" title="Ámbito de cobertura (1.2)">
        <p>Espacios físicos (escuelas, oficinas, cualquier recinto de actividad oficial), entornos digitales, el ejercicio de funciones incluso fuera del horario si hay relación directa con el cargo, y solo cuando exista relación causal con la función educativa.</p>
      </Callout>
    </>
  );
}

function Derechos() {
  return (
    <>
      <h2 style={{ marginTop: 0 }}>Tus derechos al aplicar el Protocolo <Src doc="PPD" at="3.1" /></h2>
      <ol>
        <li>Trabajar en condiciones de seguridad y respeto, con medidas razonables, oportunas y proporcionales de prevención y protección.</li>
        <li>Orientación jurídica inicial gratuita y canalización oportuna, sin perder tu derecho a representación legal particular.</li>
        <li>Atención psicoemocional cuando haya afectación ligada a hechos de violencia, acoso, hostigamiento o amenazas por tu función.</li>
        <li>Solicitar medidas preventivas, cautelares o de protección cuando exista riesgo real o inminente.</li>
        <li>Impugnar, con recurso de revisión ante el Comité General, cualquier determinación del Comité Técnico que consideres desproporcionada, injustificada o lesiva.</li>
        <li>Que las medidas no se registren en tu expediente profesional como antecedente negativo, salvo resolución definitiva y firme de autoridad competente.</li>
        <li>Protección frente a violencia digital, acoso en redes y difusión no autorizada de imágenes o grabaciones.</li>
      </ol>
      <h2>Recomendaciones preventivas <Src doc="PPD" at="3.2" /></h2>
      <p>Son orientadoras, y también sirven para tener evidencia útil si luego se activa el Protocolo.</p>
      <ul>
        <li>Conocer los procedimientos y los canales de contacto del Comité Técnico.</li>
        <li>Comunicarte con estudiantes, madres, padres o tutores solo por canales institucionales.</li>
        <li>Documentar de forma oportuna y objetiva cualquier incidente relevante, sobre todo los de conflicto o riesgo.</li>
        <li>Pedir de inmediato apoyo a la autoridad escolar ante cualquier riesgo de agresión o amenaza.</li>
        <li>No atender conflictos de manera directa o aislada con estudiantes o familias.</li>
        <li>No actuar fuera de tus funciones ni sin respaldo institucional.</li>
        <li>Respetar los lineamientos de uso de tecnologías, redes sociales y comunicación digital.</li>
        <li>Participar en las capacitaciones preventivas.</li>
      </ul>
      <h2>Escuelas en contextos de riesgo <Src doc="PPD" at="3.3" /></h2>
      <ul>
        <li>La autoridad educativa evalúa la relación entre amenazas externas, vulnerabilidad interna y exposición de las personas y del plantel.</li>
        <li>Priorizar la actuación institucional sobre la individual.</li>
        <li>Usar rutas de entrada y salida identificadas como seguras, en coordinación con la autoridad escolar.</li>
        <li>Reportar de inmediato a la autoridad escolar a toda persona o situación que ponga en riesgo a la comunidad.</li>
        <li>Seguir las indicaciones de seguridad y protección civil.</li>
      </ul>
    </>
  );
}

function Atencion() {
  return (
    <>
      <h2 style={{ marginTop: 0 }}>Orientación jurídica <Src doc="PPD" at="6.1" /></h2>
      <p>Es la primera respuesta técnica y la da el Área de Mediación. Debe ser personalizada e incluir tres cosas: un diagnóstico de tus derechos (en especial el artículo 32 Bis de la Ley de Seguridad Escolar), la ruta de justicia (procesos internos y vías externas como Fiscalía, Comisión Estatal de los Derechos Humanos, Defensoría Pública y Comisión Ejecutiva de Atención a Víctimas) y la certeza de que activar el Protocolo no afecta, en un primer momento, tu expediente ni tu estabilidad laboral.</p>
      <h2>Atención psicológica <Src doc="PPD" at="6.2" /></h2>
      <div className="tablewrap"><table className="t"><thead><tr><th>Intervención</th><th>Plazo</th><th>Cuándo</th></tr></thead><tbody>
        <tr><td>Inmediata</td><td>0 a 24 horas</td><td>Impacto emocional agudo (desorientación, labilidad, estado de choque) o hechos de violencia física directa, amenazas a la vida, agresión sexual o exposición masiva en medios digitales.</td></tr>
        <tr><td>Fase aguda</td><td>Hasta 72 horas</td><td>Cuando las condiciones geográficas u horarias impiden la atención inmediata. Pasadas 72 horas deja de ser contención de crisis y se gestiona atención terapéutica.</td></tr>
      </tbody></table></div>
      <p>Se hace en un lugar con privacidad absoluta, no se cuestiona la veracidad de los hechos durante la contención y se te aclara que estos servicios son un derecho, no una obligación. El seguimiento de largo plazo se canaliza a instancias públicas de salud.</p>
      <h2>Mediación o conciliación <Src doc="PPD" at="6.3" /></h2>
      <p>Solo con voluntad expresa de ambas partes. Cuando participan personas de pueblos originarios, el Área de Mediación procura, a petición de parte, un intérprete en su lengua materna.</p>
      <Callout kind="danger" title="No procede mediación ni conciliación cuando hay">
        <ul>
          <li>Violencia sexual o agresiones físicas graves.</li>
          <li>Amenazas a la vida o a la integridad física.</li>
          <li>Desequilibrio de poder que impida participar en igualdad de condiciones.</li>
          <li>Procedimiento penal activo contra la persona señalada como agresora, por los mismos hechos.</li>
        </ul>
      </Callout>
      <h2>Seguimiento <Src doc="PPD" at="Cap. 7" /></h2>
      <ul>
        <li>Cada caso lleva una Cédula de Seguimiento con el estado emocional, la persistencia del riesgo, las medidas aplicadas y la efectividad de las canalizaciones.</li>
        <li>El Comité vigila que activar el Protocolo no te cause estigmatización, obstaculización por mandos medios o superiores, ni presiones para desistir.</li>
        <li>Si hubo distanciamiento físico, habrá un plan de reincorporación, y no regresas hasta que el Comité lo determine con base en la evaluación de riesgo.</li>
        <li>Al cerrar el caso se te pide tu opinión sobre la atención recibida.</li>
        <li>La SEyD y SEECH publican un informe semestral con datos desagregados por género y sin identificar a nadie.</li>
      </ul>
    </>
  );
}

function Recurso() {
  const today = new Date().toISOString().slice(0, 10);
  const [fecha, setFecha] = useState(today);
  const [inhabiles, setInhabiles] = useState('');
  const set = useMemo(() => new Set(inhabiles.split(/[\s,;]+/).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))), [inhabiles]);
  let venceRecurso = '', resuelve = '', err = '';
  try {
    if (fecha) { venceRecurso = addBusinessDays(fecha, 3, set); resuelve = addBusinessDays(venceRecurso, 5, set); }
  } catch { err = 'Revisa la fecha.'; }
  return (
    <>
      <h2 style={{ marginTop: 0 }}>Recurso de revisión <Src doc="PPD" at="Cap. 8" /></h2>
      <p>Procede contra cualquier determinación del Comité Técnico. Lo resuelve el Comité General, que puede confirmar, modificar o revocar.</p>
      <ul>
        <li>Se presenta ante el Comité Técnico, por cualquier medio habilitado, <strong>dentro de tres días hábiles</strong> contados desde que se notificó la determinación.</li>
        <li>El Comité General resuelve <strong>a partir de los cinco días hábiles siguientes</strong> de haber tenido conocimiento.</li>
        <li>Mientras se tramita, <strong>las medidas de protección siguen vigentes</strong>.</li>
        <li>La resolución es definitiva dentro del Protocolo, sin perjuicio de las instancias externas a las que tengas derecho.</li>
      </ul>
      <p>Contenido mínimo del recurso: nombre y contacto, la determinación que impugnas, la fecha de notificación, tus argumentos, las pruebas que ofreces y firma o huella.</p>
      <div className="btnrow noprint"><a className="btn" href="#/formatos/recurso-revision">Preparar recurso de revisión</a></div>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Calculadora de plazo</h3>
        <label className="f">Fecha en que te notificaron la determinación
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
        </label>
        <label className="f">Días inhábiles de tu calendario (opcional)
          <span className="hint">Escríbelos como AAAA-MM-DD, separados por coma. Los Acuerdos no definen el calendario de días hábiles; aquí solo se excluyen sábados y domingos más lo que captures.</span>
          <input type="text" value={inhabiles} onChange={(e) => setInhabiles(e.target.value)} placeholder="2026-12-12, 2026-12-25" />
        </label>
        {err && <p style={{ color: 'var(--red)' }}>{err}</p>}
        {venceRecurso && !err && (
          <Callout kind="warn" title="Resultado">
            <p>El plazo para presentar el recurso vence el <strong>{formatLong(venceRecurso)}</strong>.</p>
            <p>Si lo presentas ese día, el Comité General empieza a contar sus cinco días hábiles para resolver; la fecha límite de referencia sería el <strong>{formatLong(resuelve)}</strong>.</p>
            <p className="who">Cálculo de apoyo. Si hay duda, presenta el recurso antes y confirma el cómputo con el Área de Mediación.</p>
          </Callout>
        )}
      </div>
    </>
  );
}

function Organos() {
  return (
    <>
      <h2 style={{ marginTop: 0 }}>Comité Técnico <Src doc="PPD" at="9.1" /></h2>
      <p>Gestiona, ejecuta y opera el sistema. Lo integran una persona representante de la SEyD (o de SEECH si es subsistema federalizado) y una de la Fiscalía; preside la de SEyD o SEECH y tiene voto de calidad. Recibe y resuelve las solicitudes de los tres procedimientos, dicta medidas, remite expedientes a la Fiscalía para la evaluación de riesgo, da seguimiento y mantiene un expediente único por caso con protección de datos personales.</p>
      <h2>Comité General <Src doc="PPD" at="9.2" /></h2>
      <p>Es la última instancia del sistema. Integra a una persona del Comité Técnico (que lo preside), de la SEyD o SEECH, de la Fiscalía, de la SSPE y, en su caso, de las Secciones del SNTE. Resuelve los recursos de revisión y evalúa cada trimestre la operación del sistema.</p>
      <h2>Áreas de Mediación <Src doc="PPD" at="9.3" /></h2>
      <p>Dan la orientación jurídica inicial, el acompañamiento y la primera contención psicoemocional, gestionan canalizaciones y llevan el registro de las cédulas de seguimiento.</p>
      <Callout kind="warn" title="Estado de implementación, verifícalo">
        <p>
          El Acuerdo ordena a la SEyD instalar formalmente el Comité Técnico dentro de los 120 días hábiles siguientes a su publicación y dar a conocer teléfono operativo, correo
          institucional y sedes en Chihuahua capital y Ciudad Juárez (Transitorio tercero). Los convenios con la Fiscalía y la SSPE deben firmarse y publicarse en 90 días naturales
          (Transitorio segundo). El Acuerdo se publicó el 17 de octubre de 2026, así que esos plazos todavía corren y esta aplicación no trae esos datos de contacto porque los
          documentos no los contienen. Cuando se publiquen, captúralos en la sección Directorio.
        </p>
      </Callout>
      <h2>Instituciones con las que se coordina <Src doc="PPD" at="Cap. 10" /></h2>
      <p>Fiscalía General del Estado, Secretaría de Seguridad Pública, y de forma adicional las Secciones 8 y 42 del SNTE, la Comisión Estatal de los Derechos Humanos, sector salud, Instituto Chihuahuense de Salud Mental, Comisión Estatal de Atención a las Adicciones, Instituto Chihuahuense de las Mujeres, Defensoría Pública, Comisión Ejecutiva de Atención a Víctimas, autoridades municipales, instituciones académicas y la Secretaría de Pueblos y Comunidades Indígenas.</p>
    </>
  );
}
