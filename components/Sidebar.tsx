import React, { useState, useMemo } from 'react';
import { GuideSection, ContentItem } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { SearchIcon } from './icons/SearchIcon';

interface SidebarProps {
  sections: GuideSection[];
  activeSubsection: string;
  onSelectSubsection: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResult {
    sectionTitle: string;
    subsectionId: string;
    subsectionTitle: string;
}

const Logo: React.FC = () => (
  <div className="flex items-center space-x-3 p-4 border-b border-slate-700">
     <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
     </div>
     <div>
        <h1 className="text-white font-bold text-lg">Guía APA</h1>
        <p className="text-slate-400 text-sm">ENSECH</p>
     </div>
  </div>
);


export const Sidebar: React.FC<SidebarProps> = ({ sections, activeSubsection, onSelectSubsection, isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }
    const results: SearchResult[] = [];
    const lowerCaseQuery = searchQuery.toLowerCase();

    sections.forEach((section) => {
      section.subsections.forEach((subsection) => {
        const titleMatch = subsection.title.toLowerCase().includes(lowerCaseQuery);
        
        const contentMatch = subsection.content.some((item: ContentItem) => {
            if ((item.type === 'paragraph' || item.type.startsWith('heading')) && typeof item.content === 'string') {
                return item.content.toLowerCase().includes(lowerCaseQuery);
            }
            if (item.type === 'list' && Array.isArray(item.content)) {
                return (item.content as string[]).some(listItem => listItem.toLowerCase().includes(lowerCaseQuery));
            }
            return false;
        });

        if (titleMatch || contentMatch) {
          results.push({
            sectionTitle: section.title,
            subsectionId: subsection.id,
            subsectionTitle: subsection.title,
          });
        }
      });
    });
    return results;
  }, [searchQuery, sections]);

  const handleSelectResult = (id: string) => {
    onSelectSubsection(id);
    setSearchQuery('');
    onClose();
  };
  
  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity lg:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-slate-800 text-slate-300 z-40 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
            <div className="flex justify-between items-center lg:hidden">
              <Logo />
              <button onClick={onClose} className="p-4 text-slate-400 hover:text-white lg:hidden">
                  <CloseIcon />
              </button>
            </div>
            <div className="hidden lg:block">
                 <Logo />
            </div>

            <div className="p-4 border-b border-t lg:border-t-0 border-slate-700">
                <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                        <SearchIcon className="h-5 w-5 text-slate-400" />
                    </span>
                    <input 
                        type="text"
                        placeholder="Buscar en la guía..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-700 text-white placeholder-slate-400 border border-slate-600 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    />
                </div>
            </div>
          
            <nav className="flex-grow overflow-y-auto">
              {searchQuery.trim().length > 0 ? (
                <div className="py-4">
                  {searchResults.length > 0 ? (
                    <ul>
                      {searchResults.map((result) => (
                        <li key={result.subsectionId} className="px-1">
                          <a
                            href={`#${result.subsectionId}`}
                            onClick={(e) => {
                              e.preventDefault();
                              handleSelectResult(result.subsectionId);
                            }}
                            className="block py-2 px-3 rounded-md transition-colors duration-200 hover:bg-slate-700 hover:text-white"
                          >
                            <span className="block font-medium text-white">{result.subsectionTitle}</span>
                            <span className="block text-sm text-slate-400">{result.sectionTitle}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-4 py-2 text-slate-400 text-center">No se encontraron resultados.</p>
                  )}
                </div>
              ) : (
                <ul className="py-4">
                {sections.map((section) => (
                  <li key={section.id} className="px-4 mb-4">
                    <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">{section.title}</h2>
                    <ul>
                      {section.subsections.map((subsection) => (
                        <li key={subsection.id}>
                          <a
                            href={`#${subsection.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectSubsection(subsection.id);
                              onClose();
                            }}
                            className={`block py-2 px-3 rounded-md transition-colors duration-200 text-base ${
                              activeSubsection === subsection.id
                                ? 'bg-sky-500 text-white font-semibold'
                                : 'hover:bg-slate-700 hover:text-white'
                            }`}
                          >
                            {subsection.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              )}
            </nav>
        </div>
      </aside>
    </>
  );
};