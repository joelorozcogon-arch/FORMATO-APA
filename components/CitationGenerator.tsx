import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { CheckIcon } from './icons/CheckIcon';

// FIX: This file was corrupted and has been replaced with a functional component.
// It uses the Gemini API to generate APA citations as per the project guidelines.

// As per instructions, API key is from process.env
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

type SourceType = 'book' | 'article' | 'website';

const typeLabels: Record<SourceType, string> = {
    book: 'Libro',
    article: 'Artículo',
    website: 'Sitio Web',
};

const sourceFields: Record<SourceType, string[]> = {
    book: ['authors', 'year', 'title', 'publisher'],
    article: ['authors', 'year', 'title', 'journal', 'volume', 'issue', 'pages', 'doi'],
    website: ['authors', 'year', 'month', 'day', 'pageTitle', 'websiteName', 'url'],
};

const fieldLabels: Record<string, string> = {
    authors: 'Autor(es) (separados por coma)',
    year: 'Año de publicación',
    title: 'Título del libro/artículo',
    publisher: 'Editorial',
    journal: 'Nombre de la revista',
    volume: 'Volumen',
    issue: 'Número',
    pages: 'Páginas (e.g., 25-30)',
    doi: 'DOI',
    month: 'Mes de publicación',
    day: 'Día de publicación',
    pageTitle: 'Título de la página',
    websiteName: 'Nombre del sitio web',
    url: 'URL',
};

export const CitationGenerator: React.FC = () => {
    const [sourceType, setSourceType] = useState<SourceType>('book');
    const [formData, setFormData] = useState<Record<string, string>>({});
    const [citation, setCitation] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSourceTypeChange = (type: SourceType) => {
        setSourceType(type);
        setFormData({});
        setCitation('');
        setError('');
    };
    
    const generatePrompt = () => {
        let prompt = `Genera una referencia en formato APA (Séptima Edición) para la siguiente fuente. Proporciona únicamente la referencia formateada, sin texto introductorio ni explicaciones adicionales.\n\n`;
        prompt += `Tipo de fuente: ${typeLabels[sourceType]}\n`;
        for (const field of sourceFields[sourceType]) {
            if (formData[field]) {
                prompt += `${fieldLabels[field]}: ${formData[field]}\n`;
            }
        }
        return prompt;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setCitation('');
        setError('');
        setCopied(false);
        
        const prompt = generatePrompt();

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });

            setCitation(response.text.trim());
        } catch (err) {
            console.error(err);
            setError('No se pudo generar la cita. Por favor, inténtelo de nuevo.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const copyToClipboard = () => {
        if (!citation) return;
        navigator.clipboard.writeText(citation).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }).catch(err => console.error('Failed to copy: ', err));
    };
    
    const currentFields = sourceFields[sourceType];

    return (
        <div className="p-6 my-6 bg-white rounded-lg shadow-md border border-slate-200">
            <h3 className="text-xl font-semibold font-serif text-slate-700 mb-4">Generador de Citas APA</h3>
            <div className="flex border-b border-slate-200 mb-4">
                {(Object.keys(sourceFields) as SourceType[]).map(type => (
                    <button
                        key={type}
                        onClick={() => handleSourceTypeChange(type)}
                        className={`px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none ${
                            sourceType === type 
                            ? 'border-b-2 border-sky-500 text-sky-600' 
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                    >
                        {typeLabels[type]}
                    </button>
                ))}
            </div>
            
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentFields.map(field => (
                        <div key={field}>
                            <label htmlFor={field} className="block text-sm font-medium text-slate-600 mb-1">{fieldLabels[field]}</label>
                            <input
                                type="text"
                                name={field}
                                id={field}
                                value={formData[field] || ''}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm"
                            />
                        </div>
                    ))}
                </div>
                
                <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-6 w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                    {isLoading ? 'Generando...' : 'Generar Cita'}
                </button>
            </form>

            {error && <p className="mt-4 text-sm text-red-600 bg-red-100 p-3 rounded-md">{error}</p>}
            
            {citation && (
                <div className="mt-6 p-4 bg-slate-100 rounded-md">
                    <h4 className="font-semibold text-slate-800 mb-2">Referencia Generada:</h4>
                    <div className="relative">
                        <p className="font-serif text-slate-700 pr-10">{citation}</p>
                        <button 
                            onClick={copyToClipboard} 
                            className="absolute top-0 right-0 p-1 text-slate-500 hover:text-slate-800 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
                            title="Copiar al portapapeles"
                        >
                          {copied ? <CheckIcon className="h-5 w-5 text-green-500" /> : <ClipboardIcon className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
