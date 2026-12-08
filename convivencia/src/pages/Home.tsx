import { Callout } from '../components/ui';

const TILES = [
  { to: '/ruta', kicker: 'Niñas, niños y adolescentes', title: 'Ruta de actuación ante violencia', text: 'Acoso escolar, violencia sexual, maltrato y violencia digital. Qué hacer, en qué orden y quién responde.' },
  { to: '/docente', kicker: 'Personal educativo', title: 'Protección docente', text: 'Si te agreden, amenazan o te denuncian por tu trabajo. Qué procedimiento te corresponde y cómo pedirlo.' },
  { to: '/convivencia', kicker: 'Escuela y colectivo', title: 'Convivencia escolar', text: 'Marco Local y Acuerdo Escolar de Convivencia: derechos, faltas, medidas y cómo construirlo en el CTE.' },
  { to: '/conflictos', kicker: 'Entre personal', title: 'Conflictos en el sector educativo', text: 'Lineamientos para atender conflictos laborales y de convivencia entre el personal.' },
  { to: '/formatos', kicker: 'Imprimible', title: 'Formatos', text: 'Escritos con el contenido mínimo que pide cada documento. Se llenan en el dispositivo y no se envían a ningún lado.' },
  { to: '/consulta', kicker: 'Buscador', title: 'Buscar en la normativa', text: 'Escribe una palabra y encuentra en qué documento y apartado se dice.' },
];

export function Home() {
  return (
    <>
      <div className="hero">
        <h1>Ruta de convivencia y protección escolar</h1>
        <p>
          Consulta rápida y rutas guiadas para docentes, directivos y colectivos de preescolar, primaria, telesecundaria y secundaria de Chihuahua, a partir de la normativa publicada el 17 de octubre de 2026.
        </p>
      </div>
      <Callout kind="danger" title="Si hay riesgo inmediato">
        <p>Primero resguarda a las personas y pide ayuda de emergencia (911). Después avisa a tu dirección y sigue la ruta. Esta aplicación orienta, no reemplaza el reporte oficial en Edu+Protocolo ni la intervención de las autoridades.</p>
      </Callout>
      <div className="grid two" style={{ marginTop: 14 }}>
        {TILES.map((t) => (
          <a key={t.to} className="tile" href={`#${t.to}`}>
            <span className="kicker">{t.kicker}</span>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </a>
        ))}
      </div>
      <h2>Para el Consejo Técnico Escolar</h2>
      <p>Los cuatro documentos son de observancia obligatoria y le piden algo concreto al colectivo. En la sección de convivencia hay una <a href="#/convivencia/cte">lista para revisar</a> qué ya tiene tu escuela y qué falta.</p>
    </>
  );
}
