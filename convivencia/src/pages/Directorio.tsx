import { useEffect, useState } from 'react';
import { Callout, Crumb, Src } from '../components/ui';

const KEY = 'ruta-directorio';
const CAMPOS = [
  ['ct_tel', 'Comité Técnico (Protección Docente): teléfono operativo'],
  ['ct_mail', 'Comité Técnico: correo institucional'],
  ['ct_sede', 'Comité Técnico: sede de atención'],
  ['mediacion', 'Área de Mediación o Unidad de Mediación y Convivencia de tu zona'],
  ['supervision', 'Supervisión de zona o jefatura de sector (nombre y teléfono)'],
  ['direccion', 'Dirección de tu plantel'],
  ['ppnna', 'Procuraduría de Protección de Niñas, Niños y Adolescentes (PPNNA)'],
  ['fge', 'Fiscalía General del Estado (unidad que atiende a tu municipio)'],
  ['otro', 'Otros contactos útiles'],
];


const OFICIAL = [
  { n: 'Servicios de emergencia', t: '911', d: 'Emergencias médicas, de seguridad y protección civil.' },
  { n: 'Educatel (SEP)', t: 'Resto del país 800 288 66 88. Ciudad de México 55 3601 7599. Contacto ciudadano 079.', d: 'Orientación sobre trámites, servicios y denuncias del sector educativo.', w: 'https://contacto.sep.gob.mx' },
  { n: 'Comisión Estatal de los Derechos Humanos (CEDH)', t: '800 201 1758. (614) 201 2990 al 94.', d: 'Av. Francisco Zarco y C. 24 #2427, Col. Zarco, C.P. 31020. Quejas y asesoría jurídica.', w: 'https://cedhchihuahua.org.mx/wp/' },
  { n: 'DIF Estatal', t: '(614) 214 4000', d: 'Av. Tecnológico #2903, Col. Magisterial, C.P. 31310, Chihuahua.', w: 'https://difchihuahua.gob.mx/' },
  { n: 'Procuraduría de Protección de NNA (PPNNA)', t: '(614) 214 4000', d: 'Subprocuradurías auxiliares de protección por distrito judicial. La cobertura por municipio está en el Protocolo, pp. 121 y 122.', w: 'https://difchihuahua.gob.mx/servicio/6' },
  { n: 'Sistema Estatal de Protección Integral de NNA (SIPINNA)', t: '(614) 438 48 66', d: 'C. Bustamante #2504, Altavista, C.P. 31200, Chihuahua.', w: 'https://sipinna.chihuahua.gob.mx/' },
  { n: 'Fiscalía General del Estado (FGE)', t: 'Ver página web de cada zona.', d: 'Fiscalías de distrito: centro, norte, occidente, noroeste y sur. La cobertura está en el Protocolo, pp. 123 y 124.', w: 'https://fiscalia.chihuahua.gob.mx/' },
  { n: 'Fiscalía Especializada en Atención a Mujeres Víctimas del Delito por Razones de Género y la Familia (FEM)', t: 'Ver página web.', d: 'Zonas centro, sur, norte, occidente y noroeste.', w: 'https://fiscalia.chihuahua.gob.mx/fiscalia-especializada-en-atencion-a-mujeres-victimas-del-delito-por-razones-de-genero-y-de-la-familia/' },
  { n: 'Secretaría de Salud', t: '(614) 439 99 00, ext. 21690', d: 'Ojinaga y Tercera #604, Col. Centro, C.P. 31000.', w: 'https://chihuahua.gob.mx/secretariadesalud' },
  { n: 'Instituto Chihuahuense de las Mujeres (ICHMujeres)', t: '(614) 429 35 00, ext. 15305', d: 'Av. Prolongación Teófilo Borunda 2800-A, Col. Cuauhtémoc, C.P. 31020.', w: 'https://www.institutochihuahuensedelasmujeres.gob.mx/' },
  { n: 'Tribunal Superior de Justicia (Ciudad Judicial)', t: '(614) 180 07 00 y 429 33 00, ext. 12784 y 12787', d: 'Av. Melchor Ocampo #119, Col. San Pedro, Zona Centro, C.P. 31000.', w: 'https://www.tsj.gob.mx/pj/' },
];

export function Directorio() {
  const [v, setV] = useState<Record<string, string>>({});
  useEffect(() => { try { const r = localStorage.getItem(KEY); if (r) setV(JSON.parse(r)); } catch { /* noop */ } }, []);
  const set = (k: string, val: string) => {
    const n = { ...v, [k]: val };
    setV(n);
    try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* noop */ }
  };
  return (
    <>
      <Crumb items={[{ label: 'Inicio', to: '/' }, { label: 'Directorio' }]} />
      <h1>Directorio</h1>
      <h2>Servicios a la comunidad escolar</h2>
      <p>Es el directorio que publica el Protocolo Único en su apartado 5. El propio Protocolo dice que debe actualizarse cada semestre, así que confirma los datos antes de canalizar. <Src doc="PU" at="apartado 5, pp. 120 a 125" /></p>
      <div className="grid two">
        {OFICIAL.map((o) => (
          <div key={o.n} className="card">
            <h3 style={{ margin: '0 0 4px' }}>{o.n}</h3>
            <p style={{ margin: '0 0 4px' }}><strong>{o.t}</strong></p>
            <p className="muted">{o.d}</p>
            {o.w && <p className="muted"><a href={o.w} target="_blank" rel="noopener noreferrer">{o.w}</a></p>}
          </div>
        ))}
      </div>
      <h2>Mi directorio</h2>
      <p>El Protocolo de Protección Docente no publica teléfonos ni correos del Comité Técnico ni de las áreas de mediación, y esta aplicación no inventa ninguno. Captura aquí los que te den tu supervisión o la SEyD.</p>
      <Callout kind="ok" title="Se guarda solo en este dispositivo">
        <p>Son datos de instituciones, no de alumnos. Aun así, no salen de tu teléfono. Si lo borras en tu navegador, se pierden.</p>
      </Callout>
      <div className="card">
        {CAMPOS.map(([k, label]) => (
          <label key={k} className="f">{label}<input type="text" value={v[k] ?? ''} onChange={(e) => set(k, e.target.value)} /></label>
        ))}
      </div>
    </>
  );
}
