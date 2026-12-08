import { Callout, Crumb } from '../components/ui';
import { FormDoc } from '../components/FormDoc';
import { FORMS, getForm } from '../data/forms';
import { DOCS } from '../data/sources';

export function Formatos({ id }: { id?: string }) {
  const def = id ? getForm(id) : undefined;
  if (def) return <FormDoc def={def} />;
  return (
    <>
      <Crumb items={[{ label: 'Inicio', to: '/' }, { label: 'Formatos' }]} />
      <h1>Formatos</h1>
      <p>Escritos que puedes llenar en el teléfono o la computadora e imprimir. Se arman con el contenido mínimo que pide cada documento oficial.</p>
      <Callout kind="warn" title="Son formatos de apoyo, no oficiales">
        <p>
          Los anexos 1 a 9 del Protocolo Único sí son del documento, pero el propio Protocolo dice que son ejemplificativos y que se pueden usar otros con los mismos elementos. Los demás formatos
          (protección docente y conflictos) son escritos de apoyo armados con el contenido mínimo que pide cada Acuerdo. Si tu autoridad o el sistema Edu+Protocolo exigen un formato propio, úsalo. El reporte institucional de un caso de violencia hacia niñas, niños y adolescentes se registra únicamente en Edu+Protocolo y lo hace la autoridad escolar o el
          personal autorizado (Protocolo Único, glosario).
        </p>
      </Callout>
      <div className="grid two">
        {FORMS.map((f) => (
          <a key={f.id} className="tile" href={`#/formatos/${f.id}`}>
            <span className="kicker">{DOCS[f.source.doc].short}</span>
            <h3>{f.title}</h3>
            <p>{f.subtitle}</p>
          </a>
        ))}
      </div>
    </>
  );
}
