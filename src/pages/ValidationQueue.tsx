import { useState } from 'react';
import { cn } from '@/lib/utils';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProvenancePill } from '@/components/ui/ProvenancePill';
import { MonoValue } from '@/components/ui/MonoValue';
import { Button } from '@/components/ui/Button';
import { TriangleAlert, ChevronRight, Check, Map } from 'lucide-react';
import type { Submission } from '@/types';

// Mock Data
const MOCK_SUBMISSIONS: Submission[] = [
  {
    id: 'sub-001',
    type: 'update',
    producerId: 'PRD-7482-1A',
    producerName: 'Kouassi Konan Jean',
    village: 'Agboville',
    agentName: 'A. Diallo',
    date: '2026-06-12 08:30',
    device: 'Samsung A13',
    appVersion: 'v2.1',
    status: 'staged',
    changes: {
      'Taille Ménage': { old: 4, new: 6 },
      'Superficie (déclarée)': { old: '2.5 ha', new: '3.0 ha' }
    },
    alerts: ['La superficie déclarée a augmenté de plus de 15%'],
  },
  {
    id: 'sub-002',
    type: 'update',
    producerId: 'PRD-9104-2B',
    producerName: 'Amani Yao',
    village: 'Rubino',
    agentName: 'M. Traore',
    date: '2026-06-11 14:15',
    device: 'Tecno Spark 10',
    appVersion: 'v2.1',
    status: 'staged',
    hasPolygon: true,
    calculatedArea: 3.14,
    changes: {
      'Coordonnées GPS': { old: 'Aucune', new: 'Nouveau tracé (14 points)' }
    }
  },
  {
    id: 'sub-003',
    type: 'conflict',
    producerId: 'PRD-3321-9C',
    producerName: 'Touré Mariam',
    village: 'Céchi',
    agentName: 'System',
    date: '2026-06-11 09:00',
    device: 'Cloud Merge',
    appVersion: '-',
    status: 'conflict',
    conflicts: {
      'Téléphone': { base: '+225 0102030405', propA: '+225 0707070707 (A. Diallo)', propB: '+225 0505050505 (S. Kone)' }
    }
  }
];

export default function ValidationQueue() {
  const [activeTab, setActiveTab] = useState<'update' | 'enrolment' | 'conflict'>('update');
  const [selectedSubId, setSelectedSubId] = useState<string | null>(null);

  const filteredSubmissions = MOCK_SUBMISSIONS.filter(s => s.type === activeTab);
  const selectedSub = MOCK_SUBMISSIONS.find(s => s.id === selectedSubId);

  return (
    <div className="flex h-full w-full">
      {/* Left Pane - Queue */}
      <div className="w-[380px] border-r border-[var(--color-border)] flex flex-col bg-[var(--color-surface-0)] shrink-0">
        
        {/* Header Counters */}
        <div className="p-4 border-b border-[var(--color-border)] flex items-center justify-between">
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold text-[var(--color-ink-900)]">12</span>
            <span className="text-[10px] uppercase tracking-wider text-[var(--color-ink-400)] font-semibold">En attente</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold text-[var(--color-state-validated)]">45</span>
            <span className="text-[10px] uppercase tracking-wider text-[var(--color-ink-400)] font-semibold">Validé auj.</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold text-[var(--color-state-rejected)]">3</span>
            <span className="text-[10px] uppercase tracking-wider text-[var(--color-ink-400)] font-semibold">Rejeté</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[var(--color-border)] bg-[var(--color-surface-1)]">
          <button 
            onClick={() => { setActiveTab('update'); setSelectedSubId(null); }}
            className={cn("flex-1 py-3 text-sm font-medium border-b-2 transition-colors", activeTab === 'update' ? "border-[var(--color-brand-700)] text-[var(--color-brand-900)]" : "border-transparent text-[var(--color-ink-400)] hover:text-[var(--color-ink-700)]")}
          >
            Mises à jour
          </button>
          <button 
            onClick={() => { setActiveTab('enrolment'); setSelectedSubId(null); }}
            className={cn("flex-1 py-3 text-sm font-medium border-b-2 transition-colors", activeTab === 'enrolment' ? "border-[var(--color-brand-700)] text-[var(--color-brand-900)]" : "border-transparent text-[var(--color-ink-400)] hover:text-[var(--color-ink-700)]")}
          >
            Enrôlements
          </button>
          <button 
            onClick={() => { setActiveTab('conflict'); setSelectedSubId(null); }}
            className={cn("flex-1 py-3 text-sm font-medium border-b-2 transition-colors relative", activeTab === 'conflict' ? "border-[var(--color-state-conflict)] text-[var(--color-state-conflict)]" : "border-transparent text-[var(--color-ink-400)] hover:text-[var(--color-ink-700)]")}
          >
            Conflits
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--color-state-conflict)]" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-[var(--color-surface-1)]">
          {filteredSubmissions.length === 0 ? (
            <div className="text-center py-10 text-[var(--color-ink-400)] text-sm">
              Aucune soumission à valider.
            </div>
          ) : (
            filteredSubmissions.map(sub => (
              <div 
                key={sub.id} 
                onClick={() => setSelectedSubId(sub.id)}
                className={cn(
                  "bg-[var(--color-surface-0)] p-3 rounded-[var(--radius-card)] border cursor-pointer transition-shadow hover:shadow-sm shadow-sm",
                  selectedSubId === sub.id ? "border-[var(--color-brand-500)] ring-1 ring-[var(--color-brand-500)]" : "border-[var(--color-border)]"
                )}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-semibold text-sm truncate pr-2">{sub.producerName}</span>
                  <StatusBadge status={sub.status} />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <MonoValue className="text-xs text-[var(--color-ink-400)]">{sub.producerId}</MonoValue>
                  <span className="text-xs text-[var(--color-ink-400)]">• {sub.village}</span>
                </div>
                <ProvenancePill author={sub.agentName} date={sub.date} device={sub.device} />
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right Pane - Detail / Diff Viewer */}
      <div className="flex-1 flex flex-col bg-[var(--color-surface-0)] overflow-hidden">
        {!selectedSub ? (
          <div className="flex-1 flex items-center justify-center text-[var(--color-ink-400)] bg-[var(--color-surface-1)]">
            Sélectionnez une soumission pour l'examiner.
          </div>
        ) : (
          <>
            {/* Header Detail */}
            <div className="p-6 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-4 mb-2">
                <h2 className="text-2xl font-bold">{selectedSub.producerName}</h2>
                <MonoValue className="bg-[var(--color-surface-1)] px-2 py-1 rounded text-sm">{selectedSub.producerId}</MonoValue>
                <Button variant="ghost" className="ml-auto py-1 px-3 text-xs border border-[var(--color-border)]">
                  Voir la fiche complète <ChevronRight className="w-3 h-3" />
                </Button>
              </div>
              <ProvenancePill author={selectedSub.agentName} date={selectedSub.date} device={selectedSub.device} />
            </div>

            {/* Content (Diff Viewer) */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Alerts */}
              {selectedSub.alerts?.map((alert, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-[var(--color-state-warning-bg)] border border-[#F5D3A9] rounded-[var(--radius-control)]">
                  <TriangleAlert className="w-5 h-5 text-[var(--color-state-warning)] shrink-0" />
                  <span className="text-sm font-medium text-[var(--color-ink-900)]">{alert}</span>
                </div>
              ))}

              {/* Map Thumbnail mockup for polygon */}
              {selectedSub.hasPolygon && (
                <div className="border border-[var(--color-border)] rounded-[var(--radius-card)] overflow-hidden shadow-sm">
                  <div className="h-32 bg-[var(--color-surface-2)] relative flex items-center justify-center">
                    <Map className="w-8 h-8 text-[var(--color-ink-400)] opacity-50" />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      {/* Fake Polygon trace */}
                      <svg width="100" height="80" className="opacity-80">
                        <polygon points="10,10 90,20 80,70 20,60" fill="var(--color-brand-100)" stroke="var(--color-brand-700)" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  <div className="p-3 bg-[var(--color-surface-0)] flex justify-between items-center text-sm">
                    <span className="font-medium">Nouveau tracé GPS</span>
                    <MonoValue>{selectedSub.calculatedArea} ha</MonoValue>
                  </div>
                </div>
              )}

              {/* Diff Table */}
              <div className="border border-[var(--color-border)] rounded-[var(--radius-card)] overflow-hidden shadow-sm">
                <div className="bg-[var(--color-surface-1)] grid grid-cols-2 text-xs font-bold uppercase tracking-wider text-[var(--color-ink-400)] border-b border-[var(--color-border)]">
                  <div className="p-3 border-r border-[var(--color-border)]">Ancienne Valeur (Base)</div>
                  <div className="p-3">Nouvelle Valeur (Collecte)</div>
                </div>
                
                {selectedSub.changes && (Object.entries(selectedSub.changes) as [string, {old: string|number, new: string|number}][]).map(([field, vals], index) => (
                  <div key={index} className="grid grid-cols-2 border-b border-[var(--color-border)] last:border-0 relative">
                    {/* Field label */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-brand-100)] text-[var(--color-brand-900)] text-[10px] font-bold px-2 py-0.5 rounded-full border border-white">
                      {field}
                    </div>
                    
                    <div className="p-4 pt-5 border-r border-[var(--color-border)] text-sm text-[var(--color-ink-700)] bg-[var(--color-surface-0)]">
                      {vals.old}
                    </div>
                    <div className="p-4 pt-5 text-sm font-medium text-[var(--color-ink-900)] bg-[var(--color-brand-100)]/30">
                      {vals.new}
                    </div>
                  </div>
                ))}

                {selectedSub.conflicts && (Object.entries(selectedSub.conflicts) as [string, {base: string, propA: string, propB: string}][]).map(([field, vals], index) => (
                  <div key={index} className="p-4">
                    <div className="font-bold text-[var(--color-state-conflict)] mb-2 text-sm">{field} en conflit</div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="p-2 border border-[var(--color-border)] rounded bg-[var(--color-surface-1)]">
                        <div className="text-[10px] text-[var(--color-ink-400)] uppercase mb-1">Base</div>
                        {vals.base}
                      </div>
                      <div className="p-2 border-2 border-[var(--color-state-conflict)] rounded bg-[var(--color-surface-0)] cursor-pointer hover:bg-[var(--color-state-conflict-bg)] relative">
                        <div className="text-[10px] text-[var(--color-ink-400)] uppercase mb-1">Proposition A</div>
                        {vals.propA}
                        <Check className="absolute top-2 right-2 w-4 h-4 text-[var(--color-state-conflict)]" />
                      </div>
                      <div className="p-2 border border-[var(--color-border)] rounded bg-[var(--color-surface-0)] cursor-pointer hover:bg-[var(--color-state-conflict-bg)]">
                        <div className="text-[10px] text-[var(--color-ink-400)] uppercase mb-1">Proposition B</div>
                        {vals.propB}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <button className="text-xs text-[var(--color-ink-400)] hover:text-[var(--color-ink-700)]">
                  + 14 champs inchangés masqués
                </button>
              </div>
            </div>

            {/* Action Bar */}
            <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-surface-0)] flex items-center justify-end gap-3 shrink-0">
              {activeTab === 'conflict' ? (
                <Button>
                  Résoudre le conflit
                </Button>
              ) : (
                <>
                  <Button variant="danger">
                    Rejeter
                  </Button>
                  <Button>
                    Valider et Fusionner
                  </Button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
