import { useState } from 'react';
import { Map as MapIcon, Plus, Download, Filter, ArrowDownUp, List } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/Input';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Checkbox } from '@/components/ui/Checkbox';
import { MonoValue } from '@/components/ui/MonoValue';
import { MapAdminViewer } from '@/components/map/MapAdminViewer';
import { useNavigate } from 'react-router-dom';

const MOCK_PARCELLES = [
  { id: '1', producerName: 'Kouassi Jean', producerId: 'PRD-7482-1A', culture: 'Cacao', area: 2.4, status: 'validated', modified: '2026-06-12' },
  { id: '2', producerName: 'N\'Guessan Yao', producerId: 'PRD-8822-2C', culture: 'Cacao', area: 3.1, status: 'staged', modified: '2026-06-11' },
];

export default function ParcellesList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  return (
    <div className="flex flex-col h-full bg-[var(--color-surface-1)]">
      {/* Header */}
      <div className="p-6 shrink-0 flex flex-col gap-4 bg-[var(--color-surface-0)] border-b border-[var(--color-border)] z-10 relative">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-ink-900)]">Parcelles & SIG</h1>
            <p className="text-sm text-[var(--color-ink-400)]">Gestion du patrimoine cartographique</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary">
              <Download className="w-4 h-4" /> Exporter
            </Button>
            {viewMode === 'list' ? (
              <Button onClick={() => setViewMode('map')}>
                <MapIcon className="w-4 h-4" /> Vue carte globale
              </Button>
            ) : (
              <Button onClick={() => setViewMode('list')} variant="secondary">
                <List className="w-4 h-4" /> Retour à la liste
              </Button>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-80">
            <SearchInput 
              placeholder="Rechercher producteur, ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="secondary" className="px-3 rounded-full">
            <Filter className="w-4 h-4 text-[var(--color-ink-400)]" /> Filtres (2)
          </Button>
        </div>
      </div>

      {/* Main Content (Table or Map) */}
      <div className="flex-1 overflow-hidden relative">
        {viewMode === 'list' ? (
          <div className="p-6 h-full overflow-auto">
            <div className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] shadow-sm overflow-hidden min-h-[400px]">
              <table className="w-full text-left border-collapse whitespace-nowrap min-w-max">
                <thead className="bg-[#F8FAFC] text-slate-500 text-xs font-bold uppercase tracking-wider sticky top-0 z-10 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 w-10 text-center border-r border-slate-200"><Checkbox /></th>
                    <th className="px-4 py-3">Producteur affilié</th>
                    <th className="px-4 py-3">ID Producteur</th>
                    <th className="px-4 py-3">Culture dominante</th>
                    <th className="px-4 py-3 text-right">Superficie GPS</th>
                    <th className="px-4 py-3">État Donnée</th>
                    <th className="px-4 py-3">Dernier relevé</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-slate-900 divide-y divide-slate-100">
                  {MOCK_PARCELLES.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50 cursor-pointer h-[44px]" onClick={() => navigate(`/admin/parcelles/${p.id}`)}>
                      <td className="px-4 py-2 text-center border-r border-slate-100 bg-white" onClick={e => e.stopPropagation()}><Checkbox /></td>
                      <td className="px-4 py-2 font-medium text-indigo-700">{p.producerName}</td>
                      <td className="px-4 py-2"><MonoValue className="text-xs">{p.producerId}</MonoValue></td>
                      <td className="px-4 py-2">{p.culture}</td>
                      <td className="px-4 py-2 text-right"><MonoValue>{p.area.toFixed(2)} ha</MonoValue></td>
                      <td className="px-4 py-2"><StatusBadge status={p.status as any} /></td>
                      <td className="px-4 py-2 text-slate-500">{p.modified}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <MapAdminViewer />
        )}
      </div>
    </div>
  );
}
