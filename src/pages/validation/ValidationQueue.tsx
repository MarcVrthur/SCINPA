import { useState } from 'react';
import { Search, Filter, CheckCircle, XCircle, AlertTriangle, GitMerge, AlertCircle, ArrowRight, User, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/Input';
import { Tabs } from '@/components/ui/Tabs';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Avatar } from '@/components/ui/Avatar';

// Initial Mock data
const INITIAL_SUBMISSIONS = [
  { 
    id: 'sub-1', 
    type: 'update', 
    producerName: 'Kouassi Konan Jean', 
    producerId: 'PRD-7482-1A', 
    agent: 'K. Martin', 
    date: 'Aujourd\'hui, 10:45', 
    status: 'staged', 
    conflict: false,
    changes: { 
      'Téléphone': { old: '+225 050505...', new: '+225 0102030405' }, 
      'Superficie (ha)': { old: '2.4', new: '3.1' } 
    } 
  },
  { 
    id: 'sub-2', 
    type: 'enrolment', 
    producerName: 'N\'Guessan Yao', 
    agent: 'T. Seydou', 
    date: 'Hier, 14:20', 
    status: 'staged', 
    conflict: false,
    changes: { 'Nouveau Producteur': { old: '', new: 'Fiche complète + Polygone' } }
  },
  { 
    id: 'sub-3', 
    type: 'update', 
    producerName: 'Traoré Seydou', 
    producerId: 'PRD-8822-2C', 
    agent: 'K. Martin', 
    date: 'Hier, 09:15', 
    status: 'conflict', 
    conflict: true,
    changes: { 'Village': { old: 'Agboville', new: 'Rubino' } } 
  },
];

export default function ValidationQueue() {
  const [activeTab, setActiveTab] = useState('staged');
  const [submissions, setSubmissions] = useState(INITIAL_SUBMISSIONS);
  const [selectedSubId, setSelectedSubId] = useState<string | null>(null);

  const filteredSubs = submissions.filter(s => {
    if (activeTab === 'staged') return s.status === 'staged' && !s.conflict;
    if (activeTab === 'conflicts') return s.status === 'conflict';
    if (activeTab === 'history') return s.status === 'validated' || s.status === 'rejected';
    return true;
  });

  const selectedSub = submissions.find(s => s.id === selectedSubId) || null;

  const handleAction = (id: string, action: 'validate' | 'reject' | 'resolve') => {
    setSubmissions(current => current.map(sub => {
      if (sub.id === id) {
        if (action === 'validate') return { ...sub, status: 'validated', conflict: false };
        if (action === 'reject') return { ...sub, status: 'rejected', conflict: false };
        if (action === 'resolve') return { ...sub, status: 'validated', conflict: false };
      }
      return sub;
    }));
    setSelectedSubId(null);
  };

  const stagedCount = submissions.filter(s => s.status === 'staged' && !s.conflict).length;
  const conflictsCount = submissions.filter(s => s.status === 'conflict').length;

  return (
    <div className="flex h-full bg-slate-50 overflow-hidden">
      
      {/* Left Panel: Queue */}
      <div className="w-[400px] flex flex-col bg-white border-r border-slate-200 shrink-0 z-10">
        <div className="p-4 border-b border-slate-200">
          <h1 className="text-xl font-bold text-slate-900 mb-4">File de validation</h1>
          <div className="flex gap-2">
            <SearchInput placeholder="Rechercher..." className="flex-1" />
            <Button variant="secondary" className="px-3" title="Filtres"><Filter className="w-4 h-4" /></Button>
          </div>
        </div>
        
        <Tabs 
          tabs={[
            { id: 'staged', label: 'À valider', count: stagedCount },
            { id: 'conflicts', label: 'Conflits', count: conflictsCount },
            { id: 'history', label: 'Historique' }
          ]}
          activeId={activeTab}
          onChange={setActiveTab}
          className="px-4 border-b border-slate-200"
        />

        <div className="flex-1 overflow-y-auto p-2">
          {filteredSubs.map(sub => (
            <div 
              key={sub.id} 
              onClick={() => setSelectedSubId(sub.id)}
              className={`p-3 mb-1 rounded-lg cursor-pointer transition-colors border ${selectedSubId === sub.id ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'}`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="font-bold text-sm text-slate-900 line-clamp-1">{sub.producerName}</div>
                <div className="text-xs text-slate-500 whitespace-nowrap">{sub.date}</div>
              </div>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Avatar initials={sub.agent.split(' ').map(n=>n[0]).join('')} size="sm" className="w-5 h-5 text-[10px]" />
                  {sub.agent}
                </div>
                {sub.conflict ? (
                   <span className="flex items-center gap-1 text-xs font-bold text-purple-700 bg-purple-50 border border-purple-200 px-1.5 py-0.5 rounded">
                     <AlertCircle className="w-3 h-3" /> Conflit
                   </span>
                ) : (
                   <StatusBadge status={sub.status as any} className="scale-75 origin-right" />
                )}
              </div>
            </div>
          ))}
          {filteredSubs.length === 0 && (
             <div className="p-8 text-center text-slate-500 text-sm">
               La file est vide.
             </div>
          )}
        </div>
      </div>

      {/* Right Panel: Detail (Diff Viewer) */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50">
        {!selectedSub ? (
          <EmptyState 
            title="Sélecteur de soumission"
            description="Sélectionnez une soumission dans la file de gauche pour afficher les propositions de modification et les valider."
            icon="empty"
            className="m-auto"
          />
        ) : (
          <div className="flex flex-col h-full animate-in fade-in duration-200">
            {/* Diff Header */}
            <div className="p-6 bg-white border-b border-slate-200 shrink-0">
               <div className="flex items-start justify-between mb-4">
                 <div>
                   <h2 className="text-2xl font-bold text-slate-900 mb-1 flex items-center gap-3">
                     {selectedSub.type === 'update' ? 'Mise à jour' : 'Nouvel enrôlement'}
                     <span className="text-slate-500 font-normal">: {selectedSub.producerName}</span>
                   </h2>
                   <div className="text-sm text-slate-500 flex items-center gap-2">
                      {selectedSub.producerId && <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 border border-slate-200">{selectedSub.producerId}</span>}
                      <span>Collecté le {selectedSub.date}</span>
                   </div>
                 </div>
                 {selectedSub.conflict ? (
                   <span className="flex items-center gap-1.5 text-sm font-bold text-purple-700 bg-purple-50 border border-purple-200 px-3 py-1.5 rounded-full">
                     <AlertCircle className="w-4 h-4" /> En conflit
                   </span>
                 ) : (
                   <StatusBadge status={selectedSub.status as any} />
                 )}
               </div>

               {/* Action Bar */}
               {(selectedSub.status === 'staged' || selectedSub.status === 'conflict') && (
                 <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg p-3">
                    <div className="flex items-center gap-3 text-sm">
                      <Avatar initials={selectedSub.agent.split(' ').map(n=>n[0]).join('')} size="md" />
                      <div>
                        <div className="font-bold text-slate-900">{selectedSub.agent}</div>
                        <div className="text-slate-500 text-xs">Application Agent (v2.1.0) • Tecno Spark 10</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="danger" className="bg-red-50 text-red-700 hover:bg-red-100 border-red-200" onClick={() => handleAction(selectedSub.id, 'reject')}>
                        <XCircle className="w-4 h-4 mr-1.5" /> Rejeter
                      </Button>
                      {selectedSub.conflict ? (
                         <Button className="bg-purple-600 hover:bg-purple-700 text-white" onClick={() => handleAction(selectedSub.id, 'resolve')}>
                           <GitMerge className="w-4 h-4 mr-1.5" /> Résoudre le conflit
                         </Button>
                      ) : (
                         <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => handleAction(selectedSub.id, 'validate')}>
                           <CheckCircle className="w-4 h-4 mr-1.5" /> Valider et Merger
                         </Button>
                      )}
                    </div>
                 </div>
               )}
            </div>

            {/* Diff Viewer Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-3xl mx-auto space-y-6">
                 
                 <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-bold text-slate-900 text-sm flex items-center justify-between">
                      <span>Propositions de modifications ({Object.keys(selectedSub.changes).length})</span>
                      <div className="text-xs font-normal text-slate-500">Les champs non modifiés sont masqués</div>
                    </div>
                    
                    <div className="divide-y divide-slate-100">
                       <div className="grid grid-cols-[1fr,2fr,2fr] text-xs font-bold text-slate-500 tracking-wider uppercase bg-slate-100/50 p-3">
                          <div>Champ</div>
                          <div>Valeur actuelle (Base)</div>
                          <div>Nouvelle valeur (Terrain)</div>
                       </div>
                       
                       {Object.entries(selectedSub.changes).map(([field, vals]: [string, any]) => (
                         <div key={field} className="grid grid-cols-[1fr,2fr,2fr] bg-white text-sm">
                            <div className="p-4 border-r border-slate-100 font-medium text-slate-900 flex items-center">
                              {field}
                            </div>
                            <div className="p-4 border-r border-slate-100 bg-red-50/30 text-red-900/70 line-through">
                              {vals.old || <span className="text-slate-400 italic no-underline">Vide</span>}
                            </div>
                            <div className="p-4 bg-emerald-50/40 text-emerald-800 font-medium relative">
                              {vals.new}
                              {selectedSub.status === 'staged' && (
                                <div className="absolute top-1/2 -translate-y-1/2 -left-2.5 w-5 h-5 bg-emerald-100 rounded-full border-2 border-white flex items-center justify-center">
                                   <ArrowRight className="w-3 h-3 text-emerald-600" />
                                </div>
                              )}
                              {selectedSub.status === 'validated' && (
                                <div className="absolute top-1/2 -translate-y-1/2 -left-2.5 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                                   <Check className="w-3 h-3 text-white" />
                                </div>
                              )}
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>

              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
