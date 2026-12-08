import { Callout, Crumb } from '../components/ui';
import { DOCS, PUBLICATION } from '../data/sources';
import { clearAllDrafts } from '../lib/draft';

export function Acerca() {
  return (
    <>
      <Crumb items={[{ label: 'Inicio', to: '/' }, { label: 'Acerca de' }]} />
      <h1>Acerca de esta aplicación</h1>
      <Callout kind="warn" title="No es una publicación oficial">
        <p>Es una herramienta de consulta que organiza el contenido de cuatro documentos publicados en el {PUBLICATION}. No sustituye a esos textos, a la asesoría jurídica ni a tus autoridades. Ante cualquier duda, manda el texto publicado.</p>
      </Callout>
      <h2>Documentos que cubre</h2>
      <ul>{Object.values(DOCS).map((d) => <li key={d.id}><strong>{d.short}.</strong> {d.title}.</li>)}</ul>
      <h2>Qué hace con tus datos</h2>
      <p>No tiene servidor, cuentas ni análisis de uso. Lo que escribes en un formato vive en la memoria de tu navegador mientras la página está abierta. Solo se guarda si activas el borrador local, y se borra a las 72 horas. Tu directorio se guarda en este dispositivo.</p>
      <div className="btnrow"><button className="btn danger" onClick={() => { clearAllDrafts(); alert('Se borraron los borradores de este dispositivo.'); }}>Borrar todos los borradores</button></div>
      <h2>Lo que no está en los documentos</h2>
      <p>El cálculo de días hábiles con sábado y domingo como inhábiles es un apoyo de esta aplicación, no texto de los Acuerdos. Revisa siempre tu calendario oficial. Los resúmenes de la ruta son síntesis, no transcripciones: cada paso indica el numeral del documento para que lo contrastes. Los teléfonos, correos y sedes del Comité Técnico no se han publicado en los documentos que se revisaron.</p>
    </>
  );
}
