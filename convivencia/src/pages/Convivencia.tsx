import { useEffect, useState } from 'react';
import { Acc, Callout, Crumb, Src, Steps } from '../components/ui';

const TABS = [
  ['prevencion', 'Prevención'],
  ['faltas', 'Faltas y medidas'],
  ['incidentes', 'Atención de incidentes'],
  ['inconformidad', 'Inconformidades'],
  ['acuerdo', 'Acuerdo Escolar y Consejo'],
  ['cte', 'Lista para el CTE'],
] as const;
type Tab = (typeof TABS)[number][0];

export function Convivencia({ tab }: { tab?: string }) {
  const active: Tab = (TABS.find((t) => t[0] === tab)?.[0] ?? 'prevencion') as Tab;
  return (
    <>
      <Crumb items={[{ label: 'Inicio', to: '/' }, { label: 'Convivencia escolar' }]} />
      <h1>Convivencia escolar</h1>
      <p>
        Marco Local de Convivencia Escolar de Chihuahua (Acuerdo 141/2026). Regula derechos, obligaciones, prevención, faltas, medidas disciplinarias y el procedimiento para atender incidentes en los planteles de educación básica.
      </p>
      <div className="chips" role="tablist" aria-label="Secciones">
        {TABS.map(([id, label]) => (
          <a key={id} role="tab" aria-selected={id === active} href={`#/convivencia/${id}`} className={`chip ${id === active ? 'on' : ''}`} style={{ textDecoration: 'none' }}>
            {label}
          </a>
        ))}
      </div>
      {active === 'prevencion' && <Prevencion />}
      {active === 'faltas' && <Faltas />}
      {active === 'incidentes' && <Incidentes />}
      {active === 'inconformidad' && <Inconformidad />}
      {active === 'acuerdo' && <Acuerdo />}
      {active === 'cte' && <ListaCTE />}
    </>
  );
}

function Prevencion() {
  return (
    <>
      <h2>Medidas de prevención que le tocan al plantel</h2>
      <p>
        El artículo 16 pide que la autoridad educativa favorezca la participación organizada de toda la comunidad escolar. En lo que baja al plantel, estas son las medidas más concretas. <Src doc="MLCEC" at="art. 16" />
      </p>
      <ul>
        <li>Mecanismos de alerta temprana para identificar a tiempo situaciones de riesgo o manifestaciones de violencia escolar.</li>
        <li>Identificación de lugares de posible riesgo dentro del plantel.</li>
        <li>Identificar los factores adversos del contexto que puedan influir en la comisión de faltas, para diseñar estrategias de convivencia.</li>
        <li>Formación, actualización y sensibilización periódica en prevención de la violencia escolar.</li>
        <li>Medios seguros y confidenciales para que las personas educandas presenten quejas y reportes, que pueden ser físicos o digitales.</li>
        <li>Participación de madres, padres y tutores, y apoyo de los COPAE en actividades de prevención.</li>
        <li>Programas de mejora continua en el plantel que tomen en cuenta su contexto social y comunitario.</li>
        <li>Talleres para madres, padres y tutores sobre las distintas formas de violencia.</li>
      </ul>
      <Callout kind="info" title="Apoyo psicológico">
        <p>
          Los planteles deben procurar, por sí o con apoyo interinstitucional, un área especializada en psicología clínica y educativa. Es una obligación de procurar, sujeta a posibilidad operativa. <Src doc="MLCEC" at="art. 17" />
        </p>
      </Callout>
      <h2>Lo que pide el Protocolo Único como prevención</h2>
      <p>El Protocolo Único completa lo anterior con medidas de no repetición que el plantel incorpora en sus planes. <Src doc="PU" at="1.5, 2.5, 3.5, 4.5" /></p>
      <ul>
        <li>Revisar la estrategia de prevención del plantel y aplicar herramientas para identificar causas e impacto.</li>
        <li>Incorporar en los Planes Anuales Escolares estrategias para evitar que se repitan los casos, con formación del personal y participación de las y los estudiantes.</li>
        <li>Asambleas periódicas en el aula para abordar los conflictos de forma temprana (acoso escolar).</li>
        <li>Reglas de comportamiento digital en los acuerdos escolares de convivencia, al inicio del ciclo escolar (violencia digital).</li>
        <li>Proteger los datos personales y poner el aviso de privacidad en toda la documentación y expedientes.</li>
      </ul>
    </>
  );
}

function Faltas() {
  return (
    <>
      <h2>Clasificación de las faltas</h2>
      <p>Toda falta lleva una medida disciplinaria, cuyo fin es formar. La intervención debe procurar que sea una experiencia de aprendizaje, con diálogo y razonamiento. <Src doc="MLCEC" at="arts. 48 y 49" /></p>
      <Acc title="Leves" open>
        <p>Conductas que alteran la convivencia pero no causan daño físico, psicológico o moral a otras personas. Interfieren en el proceso educativo.</p>
        <p>Tres o más faltas leves reiteradas pasan a ser falta moderada. <Src doc="MLCEC" at="art. 50" /></p>
      </Acc>
      <Acc title="Moderadas">
        <p>Conductas que atentan contra la integridad física, psicológica o moral de una o más personas, o dañan bienes personales o comunes, y afectan el aprendizaje.</p>
        <p>Si se reiteran tres o más veces y la madre, padre o tutor no las atendió, pasan a falta grave. <Src doc="MLCEC" at="art. 51" /></p>
      </Acc>
      <Acc title="Graves">
        <p>Conductas que afectan considerablemente la integridad de una o más personas, agresiones sostenidas, acoso escolar grave, hostigamiento, violencia sexual y las que son delito. <Src doc="MLCEC" at="art. 49, fr. III" /></p>
        <p>Las faltas graves que son formas de violencia pasan al Protocolo Único. <Src doc="MLCEC" at="art. 78" /></p>
      </Acc>
      <h2>Cómo se aplica una medida</h2>
      <ul>
        <li>Dejar claro que deriva de no respetar una conducta acordada, escuchar la versión de la persona educanda y dar espacio para la reflexión.</li>
        <li>Aplicarla de forma progresiva en faltas leves y moderadas, formativa y proporcional.</li>
        <li>Informar toda falta a la madre, padre o tutor y registrarla en el expediente, con hechos, intervención y compromisos.</li>
        <li>Tomar en cuenta el grado de afectación, los antecedentes y las circunstancias personales, familiares y sociales.</li>
        <li>Notificarla con discreción, de modo que solo lo sepan las personas involucradas.</li>
        <li>Evitar acciones revictimizantes o criminalizadoras. Ninguna medida puede ser contraria a la dignidad ni violar derechos humanos.</li>
        <li>Si una falta se repite o hay varias en el mismo ciclo, el CTE revisa si las estrategias sirven y qué factores influyen. <Src doc="MLCEC" at="art. 53, fr. XV" /></li>
      </ul>
      <h2>Medidas posibles</h2>
      <p>El artículo 54 enlista quince. Van de lo más leve a lo más serio, y varias exigen que la madre, padre o tutor sean corresponsables. <Src doc="MLCEC" at="art. 54" /></p>
      <ul>
        <li>Reflexión sobre la falta y exhorto verbal de la persona docente.</li>
        <li>Actividad académica de carácter formativo.</li>
        <li>Exhorto verbal o por escrito a la madre, padre o tutor, y entrevista con dirección.</li>
        <li>Actividades académicas adicionales dentro del horario escolar, en el plantel, y fuera del grupo (de uno a tres días en el caso más fuerte).</li>
        <li>Pedir a la familia atención especializada y que presente evidencia de los avances.</li>
        <li>Servicio a favor de la comunidad educativa, con autorización de la familia, cuando hubo daño a instalaciones.</li>
        <li>Educación temporal a distancia por uno o más días, con justificación y material.</li>
        <li>Cambio de plantel acordado previamente con la familia.</li>
      </ul>
      <Callout kind="warn" title="Medidas que no están en la lista">
        <p>La lista del artículo 54 no incluye suspensión de clases ni expulsión. Si vas a aplicar una medida que no está ahí, confirma antes en el texto publicado y con tu supervisión.</p>
      </Callout>
    </>
  );
}

function Incidentes() {
  return (
    <>
      <Callout kind="info" title="Orientativo">
        <p>El procedimiento es orientativo y puede adaptarse al contexto de cada plantel. Las etapas pueden darse al mismo tiempo. <Src doc="MLCEC" at="arts. 59 y 60" /></p>
      </Callout>
      <Steps
        items={[
          { title: 'Primer respondiente', body: <p>Quien primero llega atiende a la víctima, brinda auxilio e informa a dirección. Quien esté más cerca puede ser a quien se pida auxilio.</p>, src: { doc: 'MLCEC', at: 'arts. 63 y 64' } },
          { title: 'Salud', body: <p>Si hay un problema de salud o accidente que requiere urgencia, dirección pide auxilio a servicios de emergencia e informa a la familia. Si son lesiones leves, llama de inmediato a los números que dejó la familia.</p>, src: { doc: 'MLCEC', at: 'arts. 65, 66, 72 y 73' } },
          { title: 'Falta leve de una sola persona', body: <p>La persona docente resuelve con acuerdos y compromisos con la persona educanda, documenta e informa a la familia, que asume el cumplimiento de forma corresponsable.</p>, src: { doc: 'MLCEC', at: 'art. 67' } },
          { title: 'Conflicto entre figuras educativas o con familias', body: <p>Si dirección intermedió y no funcionó, se pasa a mediación del subsistema: DMC en federalizado, UMC en estatal.</p>, src: { doc: 'MLCEC', at: 'art. 68' } },
          { title: 'Incidente entre personas educandas', body: <p>Hacer que cesen las conductas, proteger a la persona agredida y atender a quien se atribuye la conducta. La persona primer respondiente levanta acta de hechos con modo, tiempo y lugar, testigos y evidencias.</p>, src: { doc: 'MLCEC', at: 'arts. 69 a 71' } },
          { title: 'Dirección documenta', body: <p>Asienta el incidente en la bitácora, abre expediente confidencial e investiga sin demora, con apoyo de docencia, sin lesionar derechos de nadie.</p>, src: { doc: 'MLCEC', at: 'arts. 75 y 76' } },
          { title: 'Valorar la gravedad', body: <p>Dirección valora si es falta moderada o grave. En caso de duda, consulta al área jurídica del sector.</p>, src: { doc: 'MLCEC', at: 'art. 77' } },
          { title: 'Si es grave y entra al Protocolo Único', body: <p>Se aplica el Protocolo según sea acoso escolar, violencia sexual, maltrato o violencia digital. Dirección informa a supervisión de los hechos y las medidas. Si hay figura educativa o familia involucrada y puede haber responsabilidad penal, se informa de inmediato a supervisión y esta al área jurídica.</p>, src: { doc: 'MLCEC', at: 'arts. 78 y 79' } },
          { title: 'Si es moderada', body: <p>Dirección convoca a quien representa a la persona educanda y propone conciliación o mediación. Si no se acepta o no se logra acuerdo, pasa al Consejo Escolar.</p>, src: { doc: 'MLCEC', at: 'arts. 80 a 82' } },
        ]}
      />
      <h2>Conciliación o mediación escolar</h2>
      <ul>
        <li>Se cita por escrito a las familias. Si solo participan las personas educandas, se informa después a la familia del resultado.</li>
        <li>Dirección recibe a las partes en un lugar que asegure confidencialidad y dirige la audiencia con diálogo, imparcialidad y escucha activa.</li>
        <li>Solo se hace con la asistencia de las partes. Si alguna no llega, se da por concluido y sigue la vía ordinaria ante el Consejo Escolar.</li>
        <li>Si hay acuerdos, el acta asienta compromisos, plazos y medidas para evitar otro conflicto. Se entrega copia a las partes y firman. Las medidas son formativas y la madre, padre o tutor firma el acuerdo.</li>
        <li>Si hubo daño, se agregan medidas restitutivas. Si una persona pertenece a un pueblo originario, puede pedir intérprete en su lengua.</li>
      </ul>
      <p><Src doc="MLCEC" at="arts. 84 a 90" /></p>
    </>
  );
}

function Inconformidad() {
  return (
    <>
      <h2>Resolución y notificación</h2>
      <ul>
        <li>Dirección convoca al Consejo Escolar para las faltas moderadas que no se resolvieron por conciliación o mediación. El Consejo tiene acceso al expediente.</li>
        <li>Dirección explica antecedentes, medidas de protección, evidencias y hace una propuesta. El Consejo determina las medidas y dirección notifica por escrito a las partes.</li>
        <li>Se cita a la madre, padre o tutor para notificar de forma personal dentro de los tres días hábiles siguientes a que se determinen las medidas.</li>
      </ul>
      <p><Src doc="MLCEC" at="arts. 91 a 94" /></p>
      <h2>Si la familia no está de acuerdo</h2>
      <Steps
        items={[
          { title: 'Se les informa del derecho en el mismo acto de notificación', when: 'Al notificar', who: 'Dirección', src: { doc: 'MLCEC', at: 'art. 95' } },
          { title: 'Presentan escrito de inconformidad ante dirección', when: 'Tres días hábiles desde que se les notificó la medida', who: 'Madre, padre o tutor', src: { doc: 'MLCEC', at: 'arts. 99 y 100' } },
          { title: 'Dirección lo turna de inmediato a supervisión', who: 'Dirección', src: { doc: 'MLCEC', at: 'art. 102' } },
          { title: 'Supervisión analiza y resuelve si confirma, modifica o revoca', when: 'Cinco días hábiles desde que lo recibe', who: 'Supervisión', src: { doc: 'MLCEC', at: 'arts. 99 y 103' } },
        ]}
      />
      <Callout kind="info" title="Qué lleva el escrito">
        <p>Nombre y domicilio de quien promueve, la determinación de la que se inconforma y quién la emitió, la fecha de notificación, los argumentos, los indicios que ofrece y la firma. <Src doc="MLCEC" at="art. 101" /></p>
      </Callout>
      <p>Para contar los días hábiles puedes usar la calculadora de la sección de <a href="#/docente/recurso">protección docente</a>. Recuerda capturar los días inhábiles de tu calendario.</p>
    </>
  );
}

function Acuerdo() {
  return (
    <>
      <h2>Cómo se elabora el Acuerdo Escolar de Convivencia (AEC)</h2>
      <p>Es el documento que construye la comunidad escolar para gestionar la convivencia en su plantel. El Marco pide, entre otras cosas, lo siguiente. <Src doc="MLCEC" at="art. 169" /></p>
      <ul>
        <li>Se diseña y construye con la participación de todas las personas de la comunidad escolar, después de una etapa de sensibilización.</li>
        <li>Toma como base el Marco Local y atiende el contexto y las particularidades de la escuela.</li>
        <li>Considera derechos, responsabilidades y obligaciones de cada parte.</li>
        <li>Redacta las normas en positivo, describiendo los comportamientos deseables, con lenguaje claro e incluyente.</li>
        <li>Adapta derechos y responsabilidades al desarrollo, edad y nivel educativo, de forma gradual.</li>
        <li>Prevé normas y medidas disciplinarias específicas, proporcionales a la falta y a la etapa de desarrollo.</li>
        <li>Incluye medidas para restaurar el daño causado, buscando que se haga de manera voluntaria.</li>
        <li>Prevé seguimiento, aplicación y ajustes bajo mejora continua.</li>
      </ul>
      <h2>Cómo se implementa</h2>
      <ul>
        <li>Se difunde y se asume por toda la comunidad escolar.</li>
        <li>Debe haber un mecanismo de revisión, implementación, seguimiento y evaluación.</li>
        <li>Vale un ciclo escolar. Se evalúa al concluir y se refrenda o se reforma al inicio del siguiente.</li>
      </ul>
      <p><Src doc="MLCEC" at="art. 170" /></p>

      <h2>Consejo Técnico Escolar</h2>
      <p>
        El CTE identifica barreras para el aprendizaje y la participación con apoyo de USAER, y lleva un registro de los incidentes de faltas moderadas y graves para analizarlos en sus reuniones y proponer medidas con base en el Marco, el AEC y los protocolos. Su actuación no libera a dirección de su responsabilidad. <Src doc="MLCEC" at="arts. 108 a 111" />
      </p>

      <h2>Consejo Escolar</h2>
      <p>Es distinto al CTE. Dirección lo constituye al inicio del ciclo escolar, dentro del COPAE. Si el COPAE no está funcionando, lo integran las personas que designe dirección. <Src doc="MLCEC" at="art. 112" /></p>
      <ul>
        <li>Integración: dirección como presidencia, una persona representante del personal docente y una madre, padre o tutor, estos dos con suplentes. En escuelas unitarias, el docente se sustituye por otra persona de la comunidad.</li>
        <li>Conoce las faltas moderadas y determina las medidas disciplinarias. Da seguimiento a las medidas aplicadas y, por conducto de dirección, a los casos graves que se canalizaron.</li>
        <li>Dirección cita con dos días hábiles de anticipación y anexa orden del día. Para que haya quórum deben estar todas las personas integrantes. Los acuerdos se toman por mayoría.</li>
        <li>Quienes integran el Consejo guardan confidencialidad y protegen los datos de las personas involucradas.</li>
        <li>Los casos graves que son materia del Protocolo Único se canalizan a las autoridades competentes a más tardar en tres días hábiles desde que se determina su existencia.</li>
      </ul>
      <p><Src doc="MLCEC" at="arts. 113 a 119" /></p>

      <h2>Por nivel</h2>
      <Acc title="Educación inicial y preescolar">
        <ul>
          <li>El diálogo es el mecanismo fundamental. Las acciones se dirigen primero a madres, padres y tutores, porque la responsabilidad del cumplimiento de las normas recae en ellos.</li>
          <li>Las reglas deben ser claras, breves y positivas. Los acuerdos pueden centrarse en compartir, esperar turnos y cuidar espacios y materiales.</li>
          <li>En educación inicial el personal está facultado para revisar y cambiar pañal, cambiar ropa y apoyar el control de esfínter, con el contacto físico estrictamente necesario, de forma profesional y conforme a los protocolos institucionales.</li>
        </ul>
        <p><Src doc="MLCEC" at="arts. 135 a 149" /></p>
      </Acc>
      <Acc title="Primaria">
        <p>Se reconoce el ejercicio gradual de derechos y responsabilidades. Ante cualquier falta se privilegia el diálogo. Se reconocen aptitudes sobresalientes y barreras para el aprendizaje, y dirección da seguimiento sistemático a la atención especializada que reciba una persona educanda. <Src doc="MLCEC" at="arts. 150 a 153" /></p>
      </Acc>
      <Acc title="Secundaria y telesecundaria">
        <p>Las personas educandas se reconocen como personas con derechos y obligaciones, con autonomía para tomar decisiones. Ante cualquier falta se privilegia el diálogo, y la observancia del AEC y de las medidas disciplinarias sirve para mantener un ambiente libre de violencia. <Src doc="MLCEC" at="arts. 154 a 159" /></p>
      </Acc>

      <h2>Quién atiende conflictos cuando el plantel no puede</h2>
      <p>
        El Departamento de Mediación y Convivencia (DMC) atiende los planteles del subsistema federalizado. La Unidad de Mediación y Convivencia (UMC) atiende los del subsistema estatal. Reciben los conflictos que dirección y supervisión no lograron resolver, y los que surgen entre docentes o entre familias y dirección. <Src doc="MLCEC" at="arts. 171 a 174" />
      </p>
    </>
  );
}

const CHECKS: { id: string; t: string; src: string }[] = [
  { id: 'aec', t: 'El plantel tiene un Acuerdo Escolar de Convivencia construido con la comunidad, y se revisa al inicio del ciclo.', src: 'MLCEC, definición de AEC' },
  { id: 'alerta', t: 'Hay un mecanismo de alerta temprana y se conocen los lugares de riesgo del plantel.', src: 'MLCEC art. 16' },
  { id: 'factores', t: 'Se identificaron los factores adversos del contexto que influyen en las faltas.', src: 'MLCEC art. 16' },
  { id: 'buzon', t: 'Existe un medio seguro y confidencial para quejas y reportes de las personas educandas.', src: 'MLCEC art. 16' },
  { id: 'formacion', t: 'Hay formación periódica del personal en prevención de la violencia.', src: 'MLCEC art. 16, PU 4.5.3' },
  { id: 'pae', t: 'El Plan Anual Escolar incluye estrategias para que no se repitan los casos.', src: 'PU 1.5, 4.5.3' },
  { id: 'digital', t: 'Las reglas de comportamiento digital están en los acuerdos de convivencia al inicio del ciclo.', src: 'PU 4.5.5' },
  { id: 'acuses', t: 'Se recabaron los acuses de conocimiento del Protocolo, del personal y de las familias.', src: 'PU Anexos 1 y 2' },
  { id: 'bitacora', t: 'La bitácora del plantel está abierta y la dirección sabe reportar en Edu+Protocolo.', src: 'PU Anexo 8' },
  { id: 'directorio', t: 'El directorio de servicios está actualizado este semestre.', src: 'PU apartado 5' },
  { id: 'colegiado', t: 'Se sabe quién integra el colegiado para acoso escolar y ciberacoso, con voto de calidad de dirección.', src: 'PU Anexo 7' },
  { id: 'consejo', t: 'El Consejo Escolar se constituyó al inicio del ciclo, con suplentes, y sabe qué casos le tocan.', src: 'MLCEC arts. 112 a 119' },
  { id: 'revision', t: 'En el CTE se revisan las faltas que se repiten y si las estrategias están funcionando.', src: 'MLCEC art. 53, fr. XV' },
];

function ListaCTE() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try { const r = localStorage.getItem('ruta-cte'); if (r) setOn(JSON.parse(r)); } catch { /* noop */ }
  }, []);
  const toggle = (id: string) => {
    const n = { ...on, [id]: !on[id] };
    setOn(n);
    try { localStorage.setItem('ruta-cte', JSON.stringify(n)); } catch { /* noop */ }
  };
  const done = CHECKS.filter((c) => on[c.id]).length;
  return (
    <>
      <h2>Qué tiene ya la escuela</h2>
      <p>Una lista para repasar en el Consejo Técnico Escolar. Cada punto sale de una disposición de los documentos. Lo que marques se queda en este dispositivo y no incluye datos de personas.</p>
      <p className="muted">{done} de {CHECKS.length} cubiertos</p>
      <div className="card">
        {CHECKS.map((c) => (
          <label key={c.id} className="check" style={{ display: 'flex', gap: 10, padding: '8px 0', alignItems: 'flex-start' }}>
            <input type="checkbox" checked={!!on[c.id]} onChange={() => toggle(c.id)} style={{ marginTop: 4 }} />
            <span>
              {c.t} <span className="src">{c.src}</span>
            </span>
          </label>
        ))}
      </div>
      <div className="btnrow noprint">
        <button className="btn" onClick={() => window.print()}>Imprimir lista</button>
      </div>
    </>
  );
}
