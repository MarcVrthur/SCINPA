import { useState } from 'react';
import { FileStack, Plus, PlayCircle, Settings, ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { StatusBadge } from '@/components/ui/StatusBadge';

export default function SurveysList() {
  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="p-8 pb-0">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Surveys & Missions</h1>
            <p className="text-sm text-slate-500">Gérez les formulaires et déployez-les sur le terrain.</p>
          </div>
          <Button>
            <Plus className="w-4 h-4" /> Créer un Survey
          </Button>
        </div>

        {/* Missions Actives */}
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <PlayCircle className="w-5 h-5 text-indigo-600" /> Missions en cours
        </h2>
        <div className="grid grid-cols-2 gap-6 mb-8">
           <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
             <div className="flex justify-between items-start mb-4">
                <div className="font-bold text-slate-900 text-lg">Recensement Annuel 2026</div>
                <StatusBadge status="validated" /> {/* Abuse of badge for "Actif" */}
             </div>
             <p className="text-sm text-slate-500 mb-4">Déployé sur 3 sections. Objectif: Mettre à jour les données de base et cartographier les nouvelles parcelles.</p>
             <div className="flex gap-4 text-sm font-medium text-slate-700">
                <div><span className="text-2xl font-bold text-indigo-700">65%</span> complété</div>
                <div className="pl-4 border-l border-slate-200">25 agents</div>
                <div className="pl-4 border-l border-slate-200">Reste 12 jours</div>
             </div>
             <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                <Button variant="secondary" className="w-full">Suivi détaillé</Button>
             </div>
           </div>
        </div>

        {/* Bibliothèque Surveys */}
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-slate-600" /> Bibliothèque de Surveys (Modèles)
        </h2>
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
               <tr>
                 <th className="pb-3 px-2">Nom du formulaire</th>
                 <th className="pb-3 px-2">Version</th>
                 <th className="pb-3 px-2">Dernière modif.</th>
                 <th className="pb-3 px-2 text-right">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
               <tr className="hover:bg-slate-50">
                 <td className="py-3 px-2 font-medium text-slate-900">Formulaire Recensement Complet</td>
                 <td className="py-3 px-2"><span className="bg-slate-100 text-slate-600 font-mono text-xs px-1.5 py-0.5 rounded">v2.1</span></td>
                 <td className="py-3 px-2 text-slate-500">12 Juin 2026</td>
                 <td className="py-3 px-2 text-right">
                    <Button variant="ghost" className="h-8 px-2">Éditer (Builder)</Button>
                    <Button variant="secondary" className="h-8 px-2 ml-2">Déployer mission</Button>
                 </td>
               </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
