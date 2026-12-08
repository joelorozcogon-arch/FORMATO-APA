import type { ReactNode } from 'react';
import { DOCS, type DocId } from '../data/sources';

export function Src({ doc, at }: { doc: DocId; at?: string }) {
  return (
    <span className="src" title={`${DOCS[doc].title}${at ? ' · ' + at : ''}`}>
      {DOCS[doc].short}
      {at ? ` · ${at}` : ''}
    </span>
  );
}

export function Callout({ kind = 'info', title, children }: { kind?: 'info' | 'warn' | 'danger' | 'ok'; title?: string; children: ReactNode }) {
  return (
    <div className={`callout ${kind}`} role={kind === 'danger' ? 'alert' : undefined}>
      {title && <strong className="t">{title}</strong>}
      {children}
    </div>
  );
}

export interface StepData {
  title: string;
  when?: string;
  who?: string;
  body?: ReactNode;
  src?: { doc: DocId; at?: string };
}

export function Steps({ items }: { items: StepData[] }) {
  return (
    <ol className="steps">
      {items.map((s, i) => (
        <li key={i}>
          {s.when && <span className="when">{s.when}</span>}
          <h3>
            {s.title}
            {s.src && <Src {...s.src} />}
          </h3>
          {s.who && <div className="who">Responsable: {s.who}</div>}
          {s.body}
        </li>
      ))}
    </ol>
  );
}

export function Acc({ title, children, open }: { title: ReactNode; children: ReactNode; open?: boolean }) {
  return (
    <details className="acc" open={open}>
      <summary>{title}</summary>
      <div className="body">{children}</div>
    </details>
  );
}

export function Crumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="crumb" aria-label="Ruta de navegación">
      {items.map((it, i) => (
        <span key={i}>
          {it.to ? <a href={`#${it.to}`}>{it.label}</a> : it.label}
          {i < items.length - 1 ? ' / ' : ''}
        </span>
      ))}
    </nav>
  );
}

export const Icon = {
  home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8M5 10v10h14V10" /></svg>,
  route: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h7a3 3 0 000-6H9a3 3 0 010-6h7" /></svg>,
  shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>,
  doc: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>,
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>,
};
