import { useMemo, useState } from 'react';
import { indexRuta } from '../data/ruta';

function norm(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

export function Consulta() {
  const [q, setQ] = useState('');
  const idx = useMemo(() => indexRuta().map((r) => ({ ...r, n: norm(r.texto + ' ' + r.donde) })), []);
  const words = norm(q).split(/\s+/).filter(Boolean);
  const res = words.length ? idx.filter((r) => words.every((w) => r.n.includes(w))).slice(0, 40) : [];
  return (
    <>
      <h1>Buscar en las rutas</h1>
      <p>Busca una palabra, por ejemplo acta, PPNNA, 911, bitácora o sindical. Se busca en los pasos de la ruta de actuación del Protocolo Único.</p>
      <input className="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Escribe una palabra" aria-label="Buscar" />
      {words.length > 0 && res.length === 0 && <p className="muted">Sin resultados. Prueba con una sola palabra.</p>}
      <ul className="results">
        {res.map((r, i) => (
          <li key={i}>
            <a href={`#${r.to}`}>{r.texto}</a>
            <div className="muted">
              {r.donde}
              {r.src ? ` · ${r.src}` : ''}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
