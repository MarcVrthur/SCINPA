import { Layers, MousePointer2, Plus, Copy, Trash2, Eye, GitBranch } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function SurveyBuilder() {
  return (
    <div className="flex h-full bg-slate-50">
      
      {/* Palette Tools (Left) */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 hidden lg:flex">
         <div className="p-4 border-b border-slate-200 bg-slate-50">
           <h3 className="font-bold text-slate-900 text-sm">Types de réponses</h3>
         </div>
         <div className="p-4 space-y-2 overflow-y-auto">
            {['Texte court', 'Paragraphe', 'Nombre local', 'Radio (Unique)', 'Cases (Multiple)', 'Sélection Réf.', 'Photo / Galerie', 'Date / Heure', 'Point GPS', 'Polygone GPS'].map(type => (
              <button key={type} className="w-full text-left px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:border-indigo-400 hover:bg-slate-50 hover:shadow-sm cursor-grab active:cursor-grabbing transition-all">
                <span className="flex items-center gap-2">
                  <MousePointer2 className="w-4 h-4 text-slate-400" />
                  {type}
                </span>
              </button>
            ))}
         </div>
      </div>

      {/* Canvas (Center) */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-100/50">
         <div className="p-4 border-b border-slate-200 bg-white flex justify-between items-center shrink-0">
            <div>
              <h2 className="font-bold text-lg text-slate-900">Formulaire Recensement 2026</h2>
              <p className="text-xs text-slate-500 mt-0.5">Dernière sauvegarde il y a 2 minutes (Brouillon)</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" className="gap-2">
                 <Eye className="w-4 h-4" /> Prévisualiser
              </Button>
              <Button className="bg-indigo-600">Publier la version</Button>
            </div>
         </div>
         
         <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center">
            <div className="w-full max-w-2xl bg-white shadow-sm border border-slate-200 rounded-xl p-0 overflow-hidden">
               {/* Header Section */}
               <div className="bg-indigo-700 p-6 text-white text-center">
                 <h1 className="text-2xl font-bold mb-2">Recensement 2026</h1>
                 <p className="opacity-80">Mise à jour des coordonnées et des structures.</p>
               </div>

               {/* Questions */}
               <div className="p-6 space-y-6">
                 
                 {/* Selected Question */}
                 <div className="relative p-5 rounded-xl border-2 border-indigo-400 bg-indigo-50/20 group">
                    <div className="absolute top-2 right-2 flex gap-1 opacity-100">
                       <button className="p-1.5 text-slate-400 hover:text-indigo-600 bg-white rounded shadow-sm border border-slate-200 shrink-0"><Copy className="w-4 h-4" /></button>
                       <button className="p-1.5 text-slate-400 hover:text-red-600 bg-white rounded shadow-sm border border-slate-200 shrink-0"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <div className="mb-3 pr-16 flex gap-2 items-center">
                       <div className="font-bold text-slate-900 text-lg flex-1">Statut matrimonial</div>
                       <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded border border-red-200">Obligatoire</span>
                    </div>
                    <div className="space-y-3">
                       {['Célibataire', 'Marié(e)', 'Veuf/Veuve'].map((opt, i) => (
                         <div key={i} className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full border border-slate-300"></div>
                            <span className="text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded w-full flex items-center justify-between">
                              {opt}
                            </span>
                         </div>
                       ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-indigo-200/50 flex gap-2">
                       <Button variant="ghost" className="text-xs h-7 text-indigo-700 bg-indigo-100"><GitBranch className="w-3 h-3 mr-1" /> Logique (1 règle)</Button>
                    </div>
                 </div>

                 {/* Non-selected Question */}
                 <div className="p-5 rounded-xl border border-slate-200 bg-white group hover:border-slate-300 cursor-pointer">
                    <div className="mb-3 flex justify-between">
                       <div className="font-bold text-slate-900 text-lg">Nombre d'enfants à charge</div>
                    </div>
                    <div className="border-b-2 border-slate-200 pb-2 text-slate-400">Réponse numérique attendue...</div>
                    <div className="mt-3 inline-flex items-center text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                       Conditionné: SI "Statut = Marié(e)"
                    </div>
                 </div>

               </div>
               
               <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
                  <Button variant="secondary" className="w-full border-dashed border-2 py-6 text-slate-500 hover:text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50">
                    <Plus className="w-5 h-5 mr-2" /> Ajouter une question
                  </Button>
               </div>
            </div>
         </div>
      </div>

      {/* Properties Panel (Right) */}
      <div className="w-[320px] bg-white border-l border-slate-200 shrink-0 z-10 flex flex-col hidden xl:flex">
         <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-sm">Propriétés de la question</h3>
         </div>
         <div className="p-5 flex-1 overflow-y-auto space-y-6">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Titre</label>
              <textarea className="w-full border border-slate-300 rounded-lg text-sm p-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none" rows={2} defaultValue="Statut matrimonial" />
            </div>
            
            <div>
              <label className="flex items-center gap-2 cursor-pointer mt-1">
                 <input type="checkbox" className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300" defaultChecked />
                 <span className="text-sm font-medium text-slate-900">Question obligatoire</span>
              </label>
            </div>

            <div className="pt-6 border-t border-slate-100">
               <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2"><GitBranch className="w-4 h-4 text-purple-600" /> Logique Conditionnelle</h4>
               <div className="bg-purple-50 border border-purple-100 rounded-lg p-3 text-sm">
                  <p className="text-purple-900 mb-2 font-medium">Afficher cette question <strong className="text-purple-700">TOUJOURS</strong>.</p>
                  <Button variant="secondary" className="bg-white border-purple-200 text-purple-700 w-full text-xs h-8">Modifier la condition</Button>
               </div>
            </div>
            
            <div className="pt-6 border-t border-slate-100">
               <h4 className="text-sm font-bold text-slate-900 mb-3">Préchargement & Liaison</h4>
               <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm">
                  <p className="text-slate-600 mb-2">Liée à : <span className="font-bold text-slate-900 bg-white px-1 border rounded">Producteur.statut_marital</span></p>
                  <Button variant="secondary" className="w-full text-xs h-8 bg-white">Modifier la liaison métier</Button>
               </div>
            </div>
         </div>
      </div>

    </div>
  );
}
