import { useState } from 'react';
import { Callout, Icon } from './components/ui';
import { useRoute } from './lib/router';
import { Home } from './pages/Home';
import { Ruta } from './pages/Ruta';
import { ProteccionDocente } from './pages/ProteccionDocente';
import { Convivencia } from './pages/Convivencia';
import { Conflictos } from './pages/Conflictos';
import { Formatos } from './pages/Formatos';
import { Consulta } from './pages/Consulta';
import { Directorio } from './pages/Directorio';
import { Acerca } from './pages/Acerca';
import { Vigencia } from './pages/Vigencia';

const NAV = [
  { to: '/', label: 'Inicio', icon: Icon.home },
  { to: '/ruta', label: 'Ruta NNA', icon: Icon.route },
  { to: '/docente', label: 'Docente', icon: Icon.shield },
  { to: '/formatos', label: 'Formatos', icon: Icon.doc },
  { to: '/consulta', label: 'Buscar', icon: Icon.search },
];
const TOP = [...NAV.slice(1, 4), { to: '/convivencia', label: 'Convivencia' }, { to: '/conflictos', label: 'Conflictos' }, NAV[4], { to: '/directorio', label: 'Directorio' }];

export function App() {
  const { path, params } = useRoute();
  const [sos, setSos] = useState(false);
  const seg = path.split('/').filter(Boolean);
  const base = '/' + (seg[0] ?? '');
  const active = (to: string) => (to === '/' ? path === '/' : path === to || path.startsWith(to + '/'));

  let page;
  switch (base) {
    case '/': page = <Home />; break;
    case '/ruta': page = <Ruta params={params} />; break;
    case '/docente': page = <ProteccionDocente tab={seg[1]} />; break;
    case '/convivencia': page = <Convivencia tab={seg[1]} />; break;
    case '/conflictos': page = <Conflictos />; break;
    case '/formatos': page = <Formatos id={seg[1]} />; break;
    case '/consulta': page = <Consulta />; break;
    case '/directorio': page = <Directorio />; break;
    case '/acerca': page = <Acerca />; break;
    case '/vigencia': page = <Vigencia />; break;
    default: page = <Home />;
  }

  return (
    <div className="shell">
      <header className="topbar">
        <div className="topbar-in">
          <a className="brand" href="#/">
            Ruta de convivencia y protección escolar
            <small>Chihuahua · normativa del 17 de octubre de 2026</small>
          </a>
          <nav className="topnav" aria-label="Principal">
            {TOP.map((n) => (
              <a key={n.to} href={`#${n.to}`} aria-current={active(n.to) ? 'page' : undefined}>{n.label}</a>
            ))}
          </nav>
          <button className="sos" onClick={() => setSos(true)}>Emergencia</button>
        </div>
      </header>
      <main className="main">
        {sos && (
          <Callout kind="danger" title="Emergencia">
            <p>Llama al 911 si hay riesgo para la vida o hecho en curso. Resguarda a las personas, avisa a dirección y después sigue la ruta.</p>
            <p><a href="tel:911">Llamar al 911</a> · <a href="#/ruta" onClick={() => setSos(false)}>Ir a la ruta</a> · <a href="#" onClick={(e) => { e.preventDefault(); setSos(false); }}>Cerrar</a></p>
          </Callout>
        )}
        {page}
      </main>
      <p className="footer">
        Herramienta de consulta. No es una publicación oficial ni sustituye el texto del Periódico Oficial. <a href="#/vigencia">Vigencia y plazos</a> · <a href="#/acerca">Acerca de</a>
      </p>
      <nav className="bottomnav" aria-label="Principal móvil">
        {NAV.map((n) => (
          <a key={n.to} href={`#${n.to}`} aria-current={active(n.to) ? 'page' : undefined}>
            {n.icon}
            {n.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
