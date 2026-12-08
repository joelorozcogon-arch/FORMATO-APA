import { Acc, Callout, Crumb, Src, Steps } from '../components/ui';

export function Conflictos() {
  return (
    <>
      <Crumb items={[{ label: 'Inicio', to: '/' }, { label: 'Conflictos en el sector educativo' }]} />
      <h1>Conflictos en el sector educativo</h1>
      <p>
        Lineamientos de la SEyD para atender conflictos entre integrantes de la comunidad escolar: personal con personal, personal con familias, familias entre sí y dirección con familias. Se aplican a personal docente,
        administrativo y de apoyo, y a la comunidad escolar de escuelas públicas y particulares (arts. 1 a 3). La atención parte del diálogo y de mecanismos alternativos de solución de conflictos (MASC).
      </p>

      <Callout kind="danger" title="Cuándo no aplica la mediación">
        <p>
          Los MASC son improcedentes cuando los hechos constituyen la probable comisión de delitos o faltas que impliquen responsabilidad administrativa (art. 25). Tampoco sustituyen la ruta del Protocolo Único si hay
          violencia hacia niñas, niños o adolescentes, ni la del Protocolo de Protección Docente si hay agresión o amenaza grave. Solo se agotan primero el diálogo y los MASC cuando no hay riesgo para la integridad física,
          emocional o los derechos de alguien (art. 24).
        </p>
      </Callout>

      <h2>Quién interviene primero y cuándo se escala</h2>
      <Steps
        items={[
          { title: 'Primera instancia: la persona con funciones de dirección', who: 'Dirección del plantel', src: { doc: 'LAC', at: 'arts. 31 y 32' }, body: <p>Todo conflicto que surge en el centro escolar lo atiende primero la dirección, como facilitadora mediante MASC. Sigue el procedimiento ordinario para la atención de incidentes del Marco Local de Convivencia.</p> },
          { title: 'Si la dirección está involucrada', who: 'Autoridad inmediata superior', src: { doc: 'LAC', at: 'art. 33' }, body: <p>La autoridad inmediata superior asume el caso desde la etapa inicial, para garantizar imparcialidad.</p> },
          { title: 'Si la intermediación no funcionó, se turna al Área de Mediación', who: 'Dirección y Área de Mediación', src: { doc: 'LAC', at: 'arts. 34 y 35' }, body: <p>El Área de Mediación también puede atraer un conflicto por su trascendencia, sin que la dirección lo haya atendido antes.</p> },
          { title: 'Si no se resuelve o hay negativa de una parte, canalización', who: 'Áreas jurídicas o autoridad competente', src: { doc: 'LAC', at: 'Etapa IX' }, body: <p>Se da vista a las áreas jurídicas o instancias correspondientes. Si el conflicto no se resuelve, el expediente va a la autoridad inmediata superior.</p> },
        ]}
      />

      <h2>Las nueve etapas del procedimiento ante el Área de Mediación <Src doc="LAC" at="art. 37" /></h2>
      <Acc title="I. Detección del conflicto" open>
        <p>El Área de Mediación puede conocer del conflicto por cualquier medio, incluida una canalización de la dirección. Antes de admitir una solicitud revisa si el conflicto surgió en un centro escolar y si ya se agotó la atención con MASC por parte de la dirección. Si hay interés, envía invitación (Anexo 10 RC.10).</p>
      </Acc>
      <Acc title="II. Registro">
        <p>Al admitir, abre expediente y registra la fecha en que se conoció el conflicto, cómo se identificó y quiénes participan, en el Anexo 01 RC.01. Se identifica si alguna parte necesita intérprete.</p>
      </Acc>
      <Acc title="III. Orden del proceso (apertura)">
        <ol>
          <li>Bienvenida y presentación.</li>
          <li>Preguntar cómo quieren ser llamadas las personas.</li>
          <li>Explicar propósito, alcance, proceso y función de la persona facilitadora.</li>
          <li>Informar los beneficios de los MASC.</li>
          <li>Explicar sus principios rectores.</li>
          <li>Evitar lenguaje técnico según contexto y nivel de instrucción.</li>
          <li>Explicar la dinámica de la sesión, que puede haber más de una y sesiones individuales.</li>
          <li>Decir las reglas y preguntar si desean agregar algo.</li>
          <li>Verificar que comprendieron y resolver dudas.</li>
        </ol>
      </Acc>
      <Acc title="IV. Entrevistas individuales">
        <p>Con cada parte, sobre su percepción del conflicto, las emociones o afectaciones, y sus expectativas o necesidades. Se registra en el Anexo 03 RC.03. Si las reuniones son separadas, las partes saben que ocurrieron, pero no lo que se habló.</p>
      </Acc>
      <Acc title="V. Análisis de la información">
        <p>Se identifican causas, intereses de las partes y viabilidad de usar MASC. Se documenta en el Anexo 04 RC.04.</p>
      </Acc>
      <Acc title="VI. Reunión conjunta">
        <p>Con la autoridad educativa correspondiente y, cuando son personas agremiadas al SNTE, con su representación sindical. Se privilegian el diálogo, la escucha activa y la empatía. Cualquiera de las partes o la persona facilitadora puede pedir un receso. Los acuerdos van en el Anexo 05 RC.05.</p>
      </Acc>
      <Acc title="VII. Lectura de la minuta y formalización">
        <p>Se lee completa la minuta para que las partes manifiesten su conformidad y, si procede, se elabora el convenio con el modelo del Anexo 13 RC.13. Si no hay convenio o es parcial, quedan a salvo los derechos de las partes. Con personas indígenas, la lectura se traduce a su lengua materna.</p>
      </Acc>
      <Acc title="VIII. Seguimiento y verificación de cumplimiento">
        <ul>
          <li>Cumplimiento total: cierre del asunto con el Anexo 08 RC.08.</li>
          <li>Modificación de acuerdos por causa justificada: Anexo 06 RC.06.</li>
          <li>Incumplimiento o negativa a continuar: se canaliza a la autoridad competente con el Anexo 07 RC.07.</li>
          <li>Remediación mediante convenio modificatorio, a petición de cualquiera de las partes: Anexo 14 RC.14.</li>
          <li>En cualquier momento una parte puede expresar su inconformidad con el inicio o la continuidad: Anexo 09 RC.09.</li>
        </ul>
      </Acc>
      <Acc title="IX. Canalización a la autoridad competente">
        <p>Si no se resuelve, hay negativa de alguna parte o el asunto requiere intervención especializada, se da vista a las áreas jurídicas o instancias correspondientes.</p>
      </Acc>

      <h2>Plazos de implementación</h2>
      <p>Los transitorios de los Lineamientos fijan plazos para que el sistema empiece a operar. Mientras tanto los registros se hacen en físico o con los medios disponibles. <Src doc="LAC" at="transitorios" /></p>
      <table>
        <thead><tr><th>Qué</th><th>Plazo</th><th>Fecha aproximada</th></tr></thead>
        <tbody>
          <tr><td>Entrada en vigor del Acuerdo</td><td>Día siguiente a su publicación (17 de octubre de 2026)</td><td>18 de octubre de 2026</td></tr>
          <tr><td>SEyD habilita el sistema y la captura automatizada de expedientes. Los anexos deben estar disponibles en las plataformas al iniciar operaciones (transitorios segundo y sexto)</td><td>No más de 180 días naturales desde la entrada en vigor</td><td>Hacia el 16 de abril de 2027</td></tr>
          <tr><td>Servicios Educativos del Estado de Chihuahua emite o adecúa sus lineamientos (tercero)</td><td>180 días naturales</td><td>Hacia el 16 de abril de 2027</td></tr>
          <tr><td>Áreas administrativas armonizan sus manuales de organización y procedimientos (cuarto)</td><td>No más de 180 días hábiles desde la vigencia</td><td>Depende del calendario oficial, no se calculó</td></tr>
          <tr><td>SEyD y Servicios Educativos firman convenios con las secciones 42 y 8 del SNTE (séptimo)</td><td>90 días naturales desde la publicación. Las demás entidades educativas, 90 días desde la entrada en vigor</td><td>Hacia el 15 de enero de 2027, y el 16 de enero para las demás</td></tr>
        </tbody>
      </table>
      <p className="muted">Las fechas son un cálculo de esta aplicación contando días corridos, con el primer día el de la entrada en vigor. Confirma con tu autoridad cómo cuenta cada plazo. Los asuntos de mediación que ya estaban en trámite los resuelve la instancia que los conoce hasta su conclusión (quinto).</p>
      <h2>Lo que conviene tener presente</h2>
      <ul>
        <li>La participación es voluntaria. Las partes pueden estar acompañadas por su representación sindical, cuando son personal agremiado, sin que sustituya su decisión personal (art. 14).</li>
        <li>Antes de entrevistas o reuniones se pone a disposición el aviso de privacidad y se recaba consentimiento (Anexo 02 RC.02) y la aceptación con compromiso de confidencialidad (Anexo 11 RC.11), art. 38.</li>
        <li>Con personas indígenas o afromexicanas se hacen ajustes de procedimiento, con intérprete de su lengua materna y, si lo solicitan, presencia de sus autoridades tradicionales (art. 13).</li>
        <li>Quien deba ausentarse del trabajo por una diligencia puede pedir constancia de asistencia (Anexo 12 RC.12, art. 42).</li>
        <li>Ningún acuerdo puede contravenir la ley, vulnerar derechos humanos o limitar el acceso y permanencia en el servicio educativo (art. 45).</li>
        <li>Toda actuación se documenta en el expediente electrónico que implemente la SEyD, desde la primera intervención de la dirección (arts. 15, 16 y 23).</li>
      </ul>
      <div className="btnrow noprint"><a className="btn" href="#/formatos">Ver formatos RC</a></div>
    </>
  );
}
