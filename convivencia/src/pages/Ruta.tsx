import { Acc, Callout, Crumb, Src, Steps, type StepData } from '../components/ui';
import { ANEXOS_PU, DERECHOS, QUIEN_LABEL, TIPOS, getCaso, type Paso, type QuienId, type TipoId } from '../data/ruta';
import { go } from '../lib/router';

function toSteps(items: Paso[]): StepData[] {
  return items.map((p) => ({
    title: p.t,
    body: p.anexo ? <p className="muted">Formato del Protocolo: <a href={`#/formatos/pu-anexo-${p.anexo}`}>{ANEXOS_PU[p.anexo].nombre}</a></p> : undefined,
    src: p.src ? { doc: 'PU', at: p.src.replace(/^PU\s*/, '') } : undefined,
  }));
}

const MOMENTOS: [string, keyof NonNullable<ReturnType<typeof getCaso>>][] = [
  ['Notificación', 'notificacion'],
  ['Intervención', 'intervencion'],
  ['Canalización', 'canalizacion'],
  ['Seguimiento', 'seguimiento'],
];

export function Ruta({ params }: { params: URLSearchParams }) {
  const tipoId = params.get('tipo') as TipoId | null;
  const quienId = params.get('quien') as QuienId | null;
  const tipo = TIPOS.find((t) => t.id === tipoId);
  const caso = tipo && quienId && tipo.quienes.includes(quienId) ? getCaso(tipo.id, quienId) : undefined;

  return (
    <>
      <Crumb items={[{ label: 'Inicio', to: '/' }, { label: 'Ruta de actuación', to: tipo ? '/ruta' : undefined }, ...(tipo ? [{ label: tipo.nombre }] : [])]} />
      <h1>Ruta de actuación ante violencia hacia niñas, niños y adolescentes</h1>

      {!tipo && (
        <>
          <Callout kind="danger" title="Antes de elegir">
            <p>Si hay un hecho en curso o una persona en peligro, llama al 911 y resguarda a la niña, niño o adolescente. El resto se ordena después.</p>
          </Callout>
          <p>
            El Protocolo Único pide cinco momentos: detección, notificación, intervención, canalización y seguimiento. No son una escalera rígida, pueden darse al mismo tiempo. Lo que cambia es qué se hace según el tipo de violencia y según a quién se atribuyen los hechos.
          </p>
          <h2>1. ¿Qué tipo de violencia es?</h2>
          <div className="grid two">
            {TIPOS.map((t) => (
              <button key={t.id} className="tile choice" onClick={() => go(`/ruta?tipo=${t.id}`)}>
                <span className="kicker">{t.capitulo}</span>
                <h3>{t.nombre}</h3>
                <p>{t.resumen}</p>
              </button>
            ))}
          </div>
          <p className="muted">Si no estás seguro, elige el que más se parezca. La ruta de violencia sexual y la de maltrato piden notificar a la PPNNA aunque la duda sea razonable.</p>
        </>
      )}

      {tipo && !caso && (
        <>
          <h2>2. ¿A quién se atribuyen los hechos?</h2>
          <p>{tipo.nombre}. Elige la opción que describe a la persona señalada.</p>
          <div className="grid two">
            {tipo.quienes.map((q) => (
              <button key={q} className="tile choice" onClick={() => go(`/ruta?tipo=${tipo.id}&quien=${q}`)}>
                <h3>{QUIEN_LABEL[q].titulo}</h3>
                <p>{QUIEN_LABEL[q].texto}</p>
              </button>
            ))}
          </div>
          {tipo.id === 'acoso' && (
            <Callout kind="info" title="Acoso entre personas educandas">
              <p>El PU define el acoso escolar como conducta entre personas educandas. Si quien agrede es una persona adulta, la ruta que corresponde es la de maltrato.</p>
            </Callout>
          )}
        </>
      )}

      {tipo && caso && quienId && (
        <>
          <p>
            <strong>{tipo.nombre}</strong>. Hechos atribuidos a: {QUIEN_LABEL[quienId].titulo.toLowerCase()}. <a href={`#/ruta?tipo=${tipo.id}`}>Cambiar</a>
          </p>
          {caso.alerta && <Callout kind="warn"><p>{caso.alerta}</p></Callout>}
          <Callout kind="info" title="Detección y primer respondiente">
            <p>
              La persona que primero sabe del hecho atiende a la víctima y brinda auxilio inmediato. Se escucha sin prejuzgar y se avisa a dirección en el momento. Toda persona del plantel tiene obligación de informar. <Src doc="PU" at="Primera parte, momentos de atención" />
            </p>
          </Callout>

          {MOMENTOS.map(([titulo, key]) => (
            <section key={key}>
              <h2>{titulo}</h2>
              <Steps items={toSteps(caso[key] as Paso[])} />
            </section>
          ))}

          <h2>Lo que no se hace</h2>
          <ul>
            {caso.noHacer.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>

          <h2>Derechos de las personas involucradas</h2>
          {DERECHOS.map((d, i) => (
            <Acc key={d.rol} title={d.rol} open={i === 0}>
              <ul>{d.items.map((x) => <li key={x}>{x}</li>)}</ul>
              {i === 0 && <p><Src doc="PU" at="Apartado XI" /></p>}
            </Acc>
          ))}

          <h2>Formatos del Protocolo que vas a necesitar</h2>
          <p>Los anexos del Protocolo son ejemplificativos, y se pueden usar otros que contengan los elementos que exige la normatividad. Aquí tienes su contenido para llenarlo e imprimirlo.</p>
          <ul>
            {Object.entries(ANEXOS_PU).map(([n, a]) => (
              <li key={n}>
                <a href={`#/formatos/pu-anexo-${n}`}>{a.nombre}</a>. {a.para}
              </li>
            ))}
          </ul>
          <Callout kind="warn" title="Reporte oficial">
            <p>Esta aplicación orienta. El reporte del caso lo hace la persona con funciones de dirección en el sistema Edu+Protocolo, y no se guarda nada de lo que veas aquí.</p>
          </Callout>
        </>
      )}
    </>
  );
}
