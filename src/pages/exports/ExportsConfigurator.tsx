import { useState } from 'react';
import { Download, SlidersHorizontal, ArrowRight, Save, LayoutTemplate, FileSpreadsheet, FileJson, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function ExportsConfigurator() {
  const [entityType, setEntityType] = useState<'producers' | 'parcelles'>('producers');
  const [format, setFormat] = useState('csv');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const estimatedRows = entityType === 'producers' ? '4,821' : '5,102';

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerated(true);
      setTimeout(() => setGenerated(false), 3000);
    }, 1500);
  };

  return (
    <div className="flex h-full bg-slate-50">
      {/* Configurator */}
      <div className="w-[500px] bg-white border-r border-slate-200 overflow-y-auto z-10 shadow-sm flex flex-col">
        <div className="p-6 border-b border-slate-200 shrink-0">
          <h1 className="text-xl font-bold text-slate-900">Exports de Données</h1>
          <p className="text-sm text-slate-500">Générez des rapports d'audit et listes CSV.</p>
        </div>
        
        <div className="flex-1 p-6 space-y-8">
           <section>
             <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">1. Type d'entité</h3>
             <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setEntityType('producers')}
                  className={`rounded-xl p-4 text-left transition-colors ${entityType === 'producers' ? 'border-2 border-indigo-600 bg-indigo-50 shadow-sm' : 'border border-slate-200 hover:border-slate-300'}`}
                >
                  <div className={`font-bold ${entityType === 'producers' ? 'text-indigo-900' : 'text-slate-900'}`}>Producteurs</div>
                  <div className={`text-xs mt-1 ${entityType === 'producers' ? 'text-indigo-700' : 'text-slate-500'}`}>Fiches et ménages</div>
                </button>
                <button 
                  onClick={() => setEntityType('parcelles')}
                  className={`rounded-xl p-4 text-left transition-colors ${entityType === 'parcelles' ? 'border-2 border-indigo-600 bg-indigo-50 shadow-sm' : 'border border-slate-200 hover:border-slate-300'}`}
                >
                  <div className={`font-bold ${entityType === 'parcelles' ? 'text-indigo-900' : 'text-slate-900'}`}>Parcelles</div>
                  <div className={`text-xs mt-1 ${entityType === 'parcelles' ? 'text-indigo-700' : 'text-slate-500'}`}>Données SIG</div>
                </button>
             </div>
           </section>

           <section>
             <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">2. Filtres optionnels</h3>
             <div className="space-y-3">
               <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm flex justify-between items-center">
                 <span className="text-slate-600 font-medium">Statut de validation</span>
                 <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-xs tracking-wider uppercase">Validé uniquement</span>
               </div>
               <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm flex justify-between items-center cursor-pointer hover:bg-slate-100">
                 <span className="text-slate-600">Ajouter un filtre (Village, Date...)</span>
                 <PlusIcon className="w-4 h-4 text-slate-400" />
               </div>
             </div>
           </section>

           <section>
             <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">3. Format de sortie</h3>
             <div className="grid grid-cols-3 gap-3">
               <button 
                 onClick={() => setFormat('csv')}
                 className={`flex flex-col items-center justify-center p-3 rounded-lg border ${format === 'csv' ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-bold' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
               >
                 <FileSpreadsheet className="w-5 h-5 mb-1" />
                 <span className="text-xs">CSV</span>
               </button>
               <button 
                 onClick={() => setFormat('xlsx')}
                 className={`flex flex-col items-center justify-center p-3 rounded-lg border ${format === 'xlsx' ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-bold' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
               >
                 <FileSpreadsheet className="w-5 h-5 mb-1" />
                 <span className="text-xs">Excel</span>
               </button>
               <button 
                 onClick={() => setFormat('json')}
                 className={`flex flex-col items-center justify-center p-3 rounded-lg border ${format === 'json' ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-bold' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
               >
                 <FileJson className="w-5 h-5 mb-1" />
                 <span className="text-xs">JSON</span>
               </button>
             </div>
           </section>
        </div>

        <div className="p-6 border-t border-slate-200 bg-slate-50 shrink-0">
           <Button className="w-full mb-3" size="lg" onClick={handleGenerate} disabled={isGenerating || generated}>
             {isGenerating ? (
               <span className="flex items-center"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" /> Préparation...</span>
             ) : generated ? (
               <span className="flex items-center text-white"><CheckCircle2 className="w-4 h-4 mr-2" /> Téléchargement lancé</span>
             ) : (
               <span><Download className="w-4 h-4 mr-2 inline-block" /> Générer l'export</span>
             )}
           </Button>
           <Button variant="ghost" className="w-full text-indigo-700">
             <Save className="w-4 h-4 mr-2" /> Enregistrer comme template
           </Button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 flex flex-col p-8 overflow-y-auto items-center justify-center bg-[#F8FAFC]">
         <div className="max-w-md text-center">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <SlidersHorizontal className="w-10 h-10 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Aperçu de l'export</h2>
            <p className="text-slate-500 mb-8">Les critères sélectionnés correspondront à environ <strong className="text-slate-900 border-b-2 border-indigo-200">{estimatedRows} lignes</strong>.</p>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-left text-sm">
              <div className="font-bold text-slate-900 mb-2">Colonnes incluses par défaut :</div>
              <div className="flex flex-wrap gap-2">
                 {entityType === 'producers' ? (
                   <>
                     <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">ID_SCINPA</span>
                     <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">Nom</span>
                     <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">Prenoms</span>
                     <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">Village</span>
                   </>
                 ) : (
                   <>
                     <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">ID_Parcelle</span>
                     <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">ID_Producteur</span>
                     <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">Superficie</span>
                     <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">Lat/Lng Array</span>
                   </>
                 )}
                 <span className="text-indigo-600 font-medium cursor-pointer">+ autres champs...</span>
              </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function PlusIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}
