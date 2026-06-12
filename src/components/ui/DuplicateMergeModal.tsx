import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Producer } from '@/types';
import { AlertTriangle, ArrowRight, ArrowLeftRight, Check } from 'lucide-react';
import { MetierBadge } from './MetierBadge';

interface DuplicateMergeModalProps {
  producerA: Producer;
  producerB: Producer;
  onClose: () => void;
  onMerge: (merged: Partial<Producer>) => void;
}

export function DuplicateMergeModal({ producerA, producerB, onClose, onMerge }: DuplicateMergeModalProps) {
  // Simple state to track which side we picked for each key
  const [selections, setSelections] = useState<Record<string, 'A' | 'B'>>({
    firstName: 'A',
    lastName: 'A',
    scinpaId: 'A',
    gender: 'A',
    birthYear: 'A',
    phone: 'A',
    village: 'A',
    section: 'A',
    status: 'A'
  });

  const [confirming, setConfirming] = useState(false);

  // Helper to get value
  const getVal = (key: keyof Producer, side: 'A' | 'B') => {
    return side === 'A' ? producerA[key] : producerB[key];
  };

  const handleMerge = () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    
    // Construct merged object
    const merged: Partial<Producer> = {};
    Object.keys(selections).forEach(k => {
      const key = k as keyof Producer;
      (merged as any)[key] = getVal(key, selections[key]);
    });
    
    onMerge(merged);
  };

  const FieldRow = ({ label, fieldKey }: { label: string; fieldKey: keyof Producer }) => {
    const valA = producerA[fieldKey] as string | number;
    const valB = producerB[fieldKey] as string | number;
    const selection = selections[fieldKey];

    const pick = (side: 'A' | 'B') => setSelections(prev => ({ ...prev, [fieldKey]: side }));

    return (
      <div className="grid grid-cols-3 items-center border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-surface-2)] transition-colors">
        <div className="p-4 border-r border-[var(--color-border)] font-medium text-sm text-[var(--color-ink-900)]">
          {label}
        </div>
        <div 
          onClick={() => pick('A')}
          className={`p-4 border-r border-[var(--color-border)] cursor-pointer text-sm relative ${selection === 'A' ? 'bg-indigo-50/50' : 'hover:bg-slate-50'}`}
        >
          {valA || '-'}
          {selection === 'A' && <Check className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-600" />}
        </div>
        <div 
          onClick={() => pick('B')}
          className={`p-4 cursor-pointer text-sm relative ${selection === 'B' ? 'bg-indigo-50/50' : 'hover:bg-slate-50'}`}
        >
          {valB || '-'}
          {selection === 'B' && <Check className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-600" />}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl flex flex-col w-full max-w-5xl h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-200 shrink-0 bg-white">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-3">
              <ArrowLeftRight className="w-5 h-5 text-indigo-600" /> 
              Fusion de Doublons
            </h2>
            <div className="bg-red-50 text-red-700 font-bold px-3 py-1 rounded text-sm border border-red-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Score de similarité : 92%
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-2">
            Veuillez choisir ligne par ligne la valeur à conserver pour la fiche finale unifiée.
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-slate-50 p-6">
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
            
            {/* Table Header */}
            <div className="grid grid-cols-3 bg-slate-100 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider sticky top-0 z-10">
              <div className="p-4 border-r border-slate-200">Champ</div>
              <div className="p-4 border-r border-slate-200 text-slate-900">
                Fiche A (Doyenne)
                <div className="text-normal font-normal text-slate-500 normal-case mt-1">{producerA.scinpaId}</div>
              </div>
              <div className="p-4 text-slate-900">
                Fiche B (Récente)
                <div className="text-normal font-normal text-slate-500 normal-case mt-1">{producerB.scinpaId}</div>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              <FieldRow label="ID Système SCINPA" fieldKey="scinpaId" />
              <FieldRow label="Nom" fieldKey="lastName" />
              <FieldRow label="Prénoms" fieldKey="firstName" />
              <FieldRow label="Genre" fieldKey="gender" />
              <FieldRow label="Année de Naissance" fieldKey="birthYear" />
              <FieldRow label="Téléphone" fieldKey="phone" />
              <FieldRow label="Village" fieldKey="village" />
              <FieldRow label="Section" fieldKey="section" />
              <FieldRow label="Statut Métier" fieldKey="status" />
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-200 bg-white shrink-0">
           {confirming ? (
             <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                   <AlertTriangle className="w-6 h-6 text-red-600" />
                   <div>
                     <div className="font-bold text-red-900">Confirmation requise</div>
                     <div className="text-sm text-red-700">La fusion écrasera la fiche non conservée (soft delete). Une archive sera conservée.</div>
                   </div>
                </div>
                <div className="flex gap-2">
                   <Button variant="secondary" onClick={() => setConfirming(false)}>Retour</Button>
                   <Button onClick={handleMerge} className="bg-red-600 hover:bg-red-700 text-white">Confirmer la fusion</Button>
                </div>
             </div>
           ) : (
             <div className="flex justify-between items-center">
               <Button variant="ghost" onClick={onClose}>Annuler</Button>
               <Button onClick={handleMerge}>
                   Préparer la fusion <ArrowRight className="w-4 h-4 ml-2" />
               </Button>
             </div>
           )}
        </div>

      </div>
    </div>
  );
}
