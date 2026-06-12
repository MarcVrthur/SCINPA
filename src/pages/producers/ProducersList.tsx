import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { SearchInput } from '@/components/ui/Input';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { MetierBadge } from '@/components/ui/MetierBadge';
import { MonoValue } from '@/components/ui/MonoValue';
import { CompletenessScore } from '@/components/ui/CompletenessScore';
import { producersDB } from '@/data/producersDb';
import { Plus, Filter, Download, ArrowDownUp } from 'lucide-react';
import { Checkbox } from '@/components/ui/Checkbox';
import { EmptyState } from '@/components/ui/EmptyState';
import { Tag } from '@/components/ui/Tag';
import { Select } from '@/components/ui/Select';
import type { ProducerStatus } from '@/types';

export default function ProducersList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Selection
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  
  // Simulated filters
  const [filterStatus, setFilterStatus] = useState<ProducerStatus | 'All'>('All');
  
  const allProducers = producersDB.getAll();

  const filteredProducers = useMemo(() => {
    return allProducers.filter(p => {
      const msTerm = searchTerm.toLowerCase().trim();
      // Remove accents for simple comparison (simplified version)
      const matchesSearch = msTerm === '' || 
        p.firstName.toLowerCase().includes(msTerm) || 
        p.lastName.toLowerCase().includes(msTerm) ||
        p.scinpaId.toLowerCase().includes(msTerm) ||
        p.cccId?.toLowerCase().includes(msTerm) ||
        p.phone?.toLowerCase().includes(msTerm) ||
        p.village.toLowerCase().includes(msTerm);
        
      const matchesStatus = filterStatus === 'All' || p.status === filterStatus;
      
      return matchesSearch && matchesStatus;
    });
  }, [allProducers, searchTerm, filterStatus]);

  const toggleAll = () => {
    if (selectedIds.size === filteredProducers.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredProducers.map(p => p.id)));
    }
  };

  const toggleOne = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setFilterStatus('All');
  };

  return (
    <div className="flex flex-col h-full bg-[var(--color-surface-1)]">
      {/* Header & Actions */}
      <div className="p-6 shrink-0 flex flex-col gap-4 bg-[var(--color-surface-0)] border-b border-[var(--color-border)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-ink-900)]">Producteurs</h1>
            <p className="text-sm text-[var(--color-ink-400)]">{allProducers.length} fiches référencées</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" disabled={selectedIds.size === 0}>
              <Download className="w-4 h-4" /> Exporter ({selectedIds.size})
            </Button>
            <Button onClick={() => navigate('/admin/producers/new')}>
              <Plus className="w-4 h-4" /> Créer un producteur
            </Button>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-80">
            <SearchInput 
              placeholder="Rechercher nom, ID, téléphone, village..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="w-48">
            <Select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              options={[
                { value: 'All', label: 'Tous les statuts' },
                { value: 'Actif', label: 'Actif' },
                { value: 'Inactif', label: 'Inactif' },
                { value: 'Sorti', label: 'Sorti' },
                { value: 'Décédé', label: 'Décédé' },
              ]}
              className="rounded-full"
            />
          </div>

          <Button variant="secondary" className="px-3 rounded-full">
            <Filter className="w-4 h-4 text-[var(--color-ink-400)]" /> Plus de filtres
          </Button>

          {/* Active Chips */}
          {(searchTerm || filterStatus !== 'All') && (
             <div className="flex-1 flex items-center gap-2 text-sm overflow-x-auto hide-scrollbar pl-2">
              <span className="font-semibold text-[var(--color-ink-700)] mr-2 flex-shrink-0">{filteredProducers.length} résultat(s)</span>
              {searchTerm && (
                 <Tag onRemove={() => setSearchTerm('')} variant="neutral">
                   "{searchTerm}"
                 </Tag>
              )}
              {filterStatus !== 'All' && (
                 <Tag onRemove={() => setFilterStatus('All')} variant="neutral">
                   Statut: {filterStatus}
                 </Tag>
              )}
              <Button variant="ghost" onClick={resetFilters} className="text-[var(--color-brand-700)] hover:text-indigo-800 px-2 h-auto ml-auto whitespace-nowrap">Réinitialiser tout</Button>
            </div>
          )}
        </div>
      </div>

      {/* Main Table */}
      <div className="flex-1 overflow-auto p-6">
        <div className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] shadow-sm overflow-hidden">
          {filteredProducers.length === 0 ? (
            <div className="py-12">
              <EmptyState 
                title="Aucun producteur trouvé" 
                description="Vos filtres ne correspondent à aucune fiche existante. Essayez de modifier vos critères de recherche." 
                icon="no-results"
                action={<Button variant="secondary" onClick={resetFilters}>Réinitialiser les filtres</Button>}
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap min-w-max">
                <thead className="bg-[#F8FAFC] text-slate-500 text-xs font-bold uppercase tracking-wider sticky top-0 z-10 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 w-10 text-center border-r border-slate-200 bg-[#F8FAFC] sticky left-0 z-20">
                      <Checkbox 
                        checked={selectedIds.size > 0 && selectedIds.size === filteredProducers.length}
                        indeterminate={selectedIds.size > 0 && selectedIds.size < filteredProducers.length}
                        onChange={toggleAll}
                      />
                    </th>
                    <th className="px-4 py-3 border-r border-slate-200 bg-[#F8FAFC] sticky left-10 z-20 shadow-[1px_0_0_0_#E2E8F0] cursor-pointer hover:bg-slate-100 transition-colors">
                      <div className="flex items-center gap-2">Identité <ArrowDownUp className="w-3 h-3"/></div>
                    </th>
                    <th className="px-4 py-3">ID SCINPA</th>
                    <th className="px-4 py-3">Statut Métier</th>
                    <th className="px-4 py-3">Village</th>
                    <th className="px-4 py-3">Section</th>
                    <th className="px-4 py-3 text-right">Parcelles</th>
                    <th className="px-4 py-3 cursor-pointer hover:bg-slate-100 transition-colors">
                      <div className="flex items-center gap-2">Complétude <ArrowDownUp className="w-3 h-3"/></div>
                    </th>
                    <th className="px-4 py-3">État Donnée</th>
                    <th className="px-4 py-3">Dernière modif.</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-slate-900 divide-y divide-slate-100">
                  {filteredProducers.map((producer) => (
                    <tr 
                      key={producer.id} 
                      className="hover:bg-slate-50 transition-colors cursor-pointer group h-[44px]"
                      onClick={() => navigate(`/admin/producers/${producer.id}`)}
                    >
                      <td className="px-4 py-2 text-center border-r border-slate-100 bg-white group-hover:bg-slate-50 sticky left-0 z-10" onClick={(e) => e.stopPropagation()}>
                        <Checkbox 
                          checked={selectedIds.has(producer.id)}
                          onChange={() => toggleOne(producer.id)}
                        />
                      </td>
                      <td className="px-4 py-2 font-medium border-r border-slate-100 bg-white group-hover:bg-slate-50 sticky left-10 z-10 shadow-[1px_0_0_0_#F1F5F9] group-hover:shadow-[1px_0_0_0_#F8FAFC]">
                        <Link to={`/admin/producers/${producer.id}`} className="group-hover:text-indigo-600 flex items-center gap-2">
                          {producer.lastName} {producer.firstName}
                          {producer.hasStaging && (
                             <span className="w-2 h-2 rounded-full bg-[var(--color-signal-recording)] flex-shrink-0" title="Une proposition est en attente dans la file de validation" />
                          )}
                        </Link>
                      </td>
                      <td className="px-4 py-2"><MonoValue className="text-xs text-slate-500">{producer.scinpaId}</MonoValue></td>
                      <td className="px-4 py-2"><MetierBadge status={producer.status} /></td>
                      <td className="px-4 py-2">{producer.village}</td>
                      <td className="px-4 py-2 text-slate-600">{producer.section}</td>
                      <td className="px-4 py-2 text-slate-600 text-right">{producer.parcellesCount}</td>
                      <td className="px-4 py-2">
                         <CompletenessScore score={producer.completeness} />
                      </td>
                      <td className="px-4 py-2"><StatusBadge status={producer.dataStatus} /></td>
                      <td className="px-4 py-2 text-slate-500">{producer.lastModified}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="mt-4 flex justify-between items-center text-sm text-[var(--color-ink-400)]">
           <span>Affiche {filteredProducers.length} lignes sur {filteredProducers.length}</span>
           <div className="flex gap-2">
              <Button variant="secondary" className="px-3" disabled>Précédent</Button>
              <Button variant="secondary" className="px-3" disabled>Suivant</Button>
           </div>
        </div>
      </div>
    </div>
  );
}
