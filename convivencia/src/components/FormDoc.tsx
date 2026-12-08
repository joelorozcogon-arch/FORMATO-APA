import { useEffect, useState } from 'react';
import { Callout, Crumb } from './ui';
import { clearDraft, DRAFT_TTL_HOURS, loadDraft, saveDraft } from '../lib/draft';
import type { DocId } from '../data/sources';

export type FieldType = 'text' | 'textarea' | 'date' | 'time' | 'select';
export interface Field {
  id: string;
  label: string;
  type?: FieldType;
  hint?: string;
  options?: string[];
  placeholder?: string;
  rows?: number;
}
export interface FormSection { title: string; fields: Field[] }
export interface FormDef {
  id: string;
  title: string;
  subtitle?: string;
  source: { doc: DocId; at: string };
  intro?: string;
  warning?: string;
  sections: FormSection[];
  signatures: string[];
  footer?: string;
}

export function FormDoc({ def }: { def: FormDef }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [persist, setPersist] = useState(false);

  useEffect(() => {
    if (persist) saveDraft(def.id, values);
  }, [persist, values, def.id]);

  const set = (id: string, v: string) => setValues((s) => ({ ...s, [id]: v }));
  const restore = () => { const d = loadDraft(def.id); if (d) setValues(d); };
  const reset = () => { setValues({}); clearDraft(def.id); };

  return (
    <>
      <div className="noprint">
        <Crumb items={[{ label: 'Inicio', to: '/' }, { label: 'Formatos', to: '/formatos' }, { label: def.title }]} />
        <h1>{def.title}</h1>
        {def.intro && <p>{def.intro}</p>}
        {def.warning && <Callout kind="warn">{<p>{def.warning}</p>}</Callout>}
        <Callout kind="ok" title="Tus datos no salen de este dispositivo">
          <p>Lo que escribes aquí no se envía a ningún servidor. Por defecto tampoco se guarda. Al final puedes imprimirlo o guardarlo como PDF desde tu navegador.</p>
        </Callout>
        {def.sections.map((sec) => (
          <fieldset key={sec.title} className="card" style={{ marginBottom: 14, border: '1px solid var(--line)' }}>
            <legend style={{ font: '700 1rem var(--serif)', color: 'var(--brand)', padding: '0 6px' }}>{sec.title}</legend>
            <div className="row2">
              {sec.fields.map((f) => (
                <label key={f.id} className="f" style={f.type === 'textarea' ? { gridColumn: '1 / -1' } : undefined}>
                  {f.label}
                  {f.hint && <span className="hint">{f.hint}</span>}
                  {f.type === 'textarea' ? (
                    <textarea rows={f.rows ?? 4} value={values[f.id] ?? ''} placeholder={f.placeholder} onChange={(e) => set(f.id, e.target.value)} />
                  ) : f.type === 'select' ? (
                    <select value={values[f.id] ?? ''} onChange={(e) => set(f.id, e.target.value)}>
                      <option value="">Selecciona</option>
                      {f.options?.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input type={f.type ?? 'text'} value={values[f.id] ?? ''} placeholder={f.placeholder} onChange={(e) => set(f.id, e.target.value)} />
                  )}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="card">
          <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <input type="checkbox" checked={persist} onChange={(e) => { setPersist(e.target.checked); if (!e.target.checked) clearDraft(def.id); }} style={{ marginTop: 5 }} />
            <span>
              <strong>Guardar un borrador en este dispositivo</strong>
              <span className="hint" style={{ display: 'block', color: 'var(--ink-soft)', fontSize: '.85rem' }}>
                Útil si te interrumpen. Se borra solo a las {DRAFT_TTL_HOURS} horas. No lo actives en un equipo compartido.
              </span>
            </span>
          </label>
          <div className="btnrow">
            <button className="btn alt" onClick={restore}>Recuperar borrador</button>
            <button className="btn danger" onClick={reset}>Borrar todo lo escrito</button>
          </div>
        </div>
        <div className="btnrow">
          <button className="btn" onClick={() => window.print()}>Imprimir o guardar como PDF</button>
        </div>
        <h2>Vista previa</h2>
      </div>

      <article className="doc" aria-label={`Vista previa de ${def.title}`}>
        <h1>{def.title}</h1>
        {def.subtitle && <div className="meta">{def.subtitle}</div>}
        {def.sections.map((sec) => (
          <section key={sec.title}>
            <h2>{sec.title}</h2>
            {sec.fields.map((f) => (
              <div key={f.id} style={{ marginBottom: 8 }}>
                <strong>{f.label}:</strong>
                <div className="line">{values[f.id] ?? ''}</div>
              </div>
            ))}
          </section>
        ))}
        <div className="sign">{def.signatures.map((s) => <div key={s}>{s}</div>)}</div>
        <p style={{ fontSize: 11, marginTop: 26 }}>
          {def.footer ?? `Formato de apoyo elaborado con base en ${def.source.at}. No es un formato oficial publicado; verifica si tu autoridad exige un formato específico.`}
        </p>
      </article>
    </>
  );
}
