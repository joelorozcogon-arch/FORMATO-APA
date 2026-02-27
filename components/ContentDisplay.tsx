
import React, { useState } from 'react';
import { GuideSection, ContentItem, TableData, ExampleData, Subsection } from '../types';
import { CitationGenerator } from './CitationGenerator';
import { ShareIcon } from './icons/ShareIcon';
import { CheckIcon } from './icons/CheckIcon';

interface ContentDisplayProps {
  sections: GuideSection[];
  activeSubsection: string;
}

const BarChart: React.FC = () => {
    const data = [
      { label: "A) Recomendaciones de amigos o colegas.", value: 31, color: 'bg-blue-500' },
      { label: "B) Revisión de estudios o experiencias presentadas en otros contextos académicos.", value: 21, color: 'bg-green-500' },
      { label: "C) Mi propia experiencia y conocimiento.", value: 38, color: 'bg-orange-500' },
      { label: "D) Recomendación de los estudiantes.", value: 7, color: 'bg-purple-500' },
    ];
    const maxValue = Math.max(...data.map(d => d.value));

    return (
        <div className="p-6 my-6 bg-white rounded-lg shadow-md border border-slate-200">
            <div className="mb-2 text-left">
                <p className="font-bold text-slate-800">Figura 1</p>
                <p className="italic text-slate-600">Distribución de las respuestas al primer planteamiento de la categoría “Motivaciones y uso de TIC”</p>
            </div>
            <div className="space-y-4">
                {data.map((item) => (
                    <div key={item.label} className="flex items-center">
                        <div className="w-1/3 text-sm text-slate-600 pr-2 text-right">{item.label}</div>
                        <div className="w-2/3 flex items-center">
                            <div className="w-full bg-slate-200 rounded-full h-6 mr-2">
                               <div 
                                 className={`${item.color} h-6 rounded-full flex items-center justify-end pr-2 text-white font-bold text-sm`} 
                                 style={{ width: `${(item.value / maxValue) * 100}%` }}
                               >
                                 {item.value}
                               </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-4 text-center text-sm text-slate-500">
              Fuente: Velázquez y Andrade (2022).
            </div>
        </div>
    );
};

const renderContentItem = (item: ContentItem, index: number) => {
  switch (item.type) {
    case 'heading1':
      // FIX: Cast item.content to string to satisfy ReactNode type.
      return <h1 key={index} className="text-4xl font-bold font-serif text-slate-800 mt-8 mb-6 pb-2 border-b border-slate-300">{item.content as string}</h1>;
    case 'heading2':
      // FIX: Cast item.content to string to satisfy ReactNode type.
      return <h2 key={index} className="text-2xl font-bold font-serif text-slate-700 mt-6 mb-4">{item.content as string}</h2>;
    case 'heading3':
      // FIX: Cast item.content to string to satisfy ReactNode type.
      return <h3 key={index} className="text-xl font-semibold font-serif text-slate-700 mt-4 mb-3">{item.content as string}</h3>;
    case 'paragraph':
      // FIX: Cast item.content to string to satisfy ReactNode type.
      return <p key={index} className="text-slate-700 leading-relaxed mb-4 text-base font-serif">{item.content as string}</p>;
    case 'list':
      return (
        <ul key={index} className="list-disc list-inside space-y-2 mb-4 pl-4 font-serif">
          {(item.content as string[]).map((li, i) => <li key={i} className="text-slate-700">{li}</li>)}
        </ul>
      );
    case 'table': {
        const table = item.content as TableData;
        return (
            <div key={index} className="my-6 overflow-x-auto">
                <div className="mb-2 text-left">
                    <p className="font-bold text-slate-800">{table.title}</p>
                    <p className="italic text-slate-600">{table.subtitle}</p>
                </div>
                <table className="w-full text-sm text-left text-slate-500 border-collapse border border-slate-300">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-100">
                        <tr>
                            {table.headers.map((h, i) => <th key={i} scope="col" className="px-6 py-3 border border-slate-300">{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {table.rows.map((row, i) => (
                             <tr key={i} className="bg-white border-b hover:bg-slate-50">
                                {row.map((cell, j) => (
                                    <td key={j} className="px-6 py-4 border border-slate-300 align-top">
                                        {Array.isArray(cell) ? (
                                            <ul className="space-y-1">
                                                {cell.map((text, k) => <li key={k}>{text}</li>)}
                                            </ul>
                                        ) : cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="mt-2 text-center text-sm text-slate-500">{table.source}</div>
            </div>
        );
    }
    case 'example': {
        const example = item.content as ExampleData;
        const hasDescription = example.description && example.description.length > 0;
        return (
            <div key={index} className="my-4 p-4 border-l-4 border-sky-500 bg-slate-100 rounded-r-lg">
                {example.title && <h4 className="font-bold text-slate-800 mb-2">{example.title}</h4>}
                {hasDescription && example.description?.map((p, i) => (
                    <p key={i} className={`font-serif italic text-slate-600 ${i === 1 ? 'pl-5' : ''}`}>
                      {p}
                    </p>
                ))}
                {example.reference && <p className="font-serif text-slate-800 mt-2 pl-5" style={{ textIndent: '-20px' }}>{example.reference}</p>}
                {example.citation && example.citation.map((c, i) => <p key={i} className="font-serif text-sm text-sky-700 mt-2">{c}</p>)}
            </div>
        )
    }
    case 'image-bar-chart':
        return <BarChart key={index} />;
    default:
      return null;
  }
};

export const ContentDisplay: React.FC<ContentDisplayProps> = ({ sections, activeSubsection }) => {
  const [copied, setCopied] = useState(false);
  
  let activeData: Subsection | undefined;

  for (const section of sections) {
    const subsection = section.subsections.find(sub => sub.id === activeSubsection);
    if (subsection) {
      activeData = subsection;
      break;
    }
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }).catch(err => console.error('Failed to copy: ', err));
  };
  
  const renderActiveComponent = () => {
    if (!activeData) return null;
    if (activeData.component === 'CitationGenerator') {
      return <CitationGenerator />;
    }
    return activeData.content.map(renderContentItem);
  };

  return (
    <main className="lg:ml-72 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-start mb-6 pb-2 border-b border-slate-300">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-slate-800">
            {activeData?.title || 'Guía APA'}
          </h1>
          <div className="relative ml-4">
            <button 
              onClick={handleShare}
              className="p-2 text-slate-500 hover:text-sky-600 rounded-full hover:bg-slate-100 transition-colors"
              title="Copiar enlace"
            >
              <ShareIcon className="h-6 w-6" />
            </button>
            {copied && (
              <div className="absolute top-full right-0 mt-2 flex items-center bg-slate-800 text-white text-xs whitespace-nowrap px-3 py-1.5 rounded-md shadow-lg animate-fade-in z-10">
                <CheckIcon className="w-4 h-4 mr-2 text-green-400" />
                Enlace copiado
              </div>
            )}
          </div>
        </div>
        {renderActiveComponent()}
      </div>
    </main>
  );
};
