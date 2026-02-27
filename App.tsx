
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ContentDisplay } from './components/ContentDisplay';
import { GUIDE_CONTENT } from './constants/apaGuideContent';
import { MenuIcon } from './components/icons/MenuIcon';
import { ShareIcon } from './components/icons/ShareIcon';
import { CheckIcon } from './components/icons/CheckIcon';

const App: React.FC = () => {
  const [activeSubsection, setActiveSubsection] = useState<string>('intro');
  const [isSidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState(false);

  const handleSelectSubsection = (id: string) => {
    setActiveSubsection(id);
    const element = document.getElementById('content-top');
    if (element) {
        element.scrollTop = 0;
    }
  };

  useEffect(() => {
    // On initial load, set the active section from hash or default
    const hash = window.location.hash.replace('#', '');
    const allSubsectionIds = GUIDE_CONTENT.flatMap(s => s.subsections.map(sub => sub.id));
    if (hash && allSubsectionIds.includes(hash)) {
      setActiveSubsection(hash);
    } else {
      setActiveSubsection('intro');
    }
  }, []);

  useEffect(() => {
    // Update hash when active subsection changes
    window.location.hash = activeSubsection;
  }, [activeSubsection]);
  
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }).catch(err => console.error('Failed to copy: ', err));
  };

  return (
    <div className="min-h-screen bg-slate-50 relative">
      <Sidebar
        sections={GUIDE_CONTENT}
        activeSubsection={activeSubsection}
        onSelectSubsection={handleSelectSubsection}
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div id="content-top" className="flex flex-col h-screen">
        <header className="sticky top-0 bg-white/80 backdrop-blur-md shadow-sm z-20 lg:hidden flex items-center justify-between p-4">
           <div className="flex items-center">
             <button onClick={() => setSidebarOpen(true)} className="text-slate-600 hover:text-slate-900">
                 <MenuIcon />
             </button>
             <div className="ml-4">
                  <h1 className="text-slate-800 font-bold">Guía de Formato APA</h1>
             </div>
           </div>
           <div className="relative">
             <button 
                onClick={handleShare} 
                className="text-slate-600 hover:text-slate-900 p-1" 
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
        </header>
        <div className="flex-grow overflow-y-auto">
          <ContentDisplay sections={GUIDE_CONTENT} activeSubsection={activeSubsection} />
        </div>
      </div>
    </div>
  );
};

export default App;
