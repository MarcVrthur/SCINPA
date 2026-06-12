import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { producersDB } from '@/data/producersDb';
import { Select } from '@/components/ui/Select';
import { AlertInline } from '@/components/ui/AlertInline';
import { ChevronLeft, AlertTriangle } from 'lucide-react';
import { DuplicateMergeModal } from '@/components/ui/DuplicateMergeModal';
import type { Producer, ProducerStatus } from '@/types';

// Referentiels mock
const REFERENTIELS = {
  villages: ['Agboville', 'Rubino', 'Céchi', 'Grand-Morié', 'Azaguié'],
  sections: ['Section Centre', 'Section Nord', 'Section Sud', 'Section Est', 'Section Ouest'],
};

export default function ProducerForm() {
  const { id } = useParams<{ id: string }>(); // undefined if "new"
  const navigate = useNavigate();
  
  const isNew = !id || id === 'new';
  const existingProducer = id && id !== 'new' ? producersDB.getById(id) : null;

  const [formData, setFormData] = useState<Partial<Producer>>({
    firstName: '',
    lastName: '',
    gender: 'M',
    birthYear: undefined,
    nationality: 'Ivoirienne',
    phone: '',
    village: REFERENTIELS.villages[0],
    section: REFERENTIELS.sections[0],
    status: 'Actif',
    certifications: []
  });

  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [duplicateWarning, setDuplicateWarning] = useState<Producer | null>(null);
  const [showMergeModal, setShowMergeModal] = useState(false);

  // Validation states
  const [errors, setErrors] = useState<{ phone?: string, age?: string }>({});

  useEffect(() => {
    if (existingProducer) {
      setFormData(existingProducer);
    }
  }, [existingProducer]);

  // Mock auto-save
  useEffect(() => {
    if (!isNew && formData.lastName) {
      const timer = setTimeout(() => {
        const now = new Date();
        setLastSaved(`${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [formData, isNew]);

  // Real-time duplication detection
  useEffect(() => {
    if (formData.lastName && formData.village && formData.lastName.length > 2) {
      const match = producersDB.getAll().find(p => 
        p.id !== formData.id &&
        p.lastName.toLowerCase() === formData.lastName?.toLowerCase() &&
        p.village.toLowerCase() === formData.village?.toLowerCase()
      );
      setDuplicateWarning(match || null);
    } else {
      setDuplicateWarning(null);
    }
  }, [formData.lastName, formData.village, formData.id]);

  const validateForm = () => {
    const errs: any = {};
    const currentYear = new Date().getFullYear();
    
    if (formData.birthYear) {
      const age = currentYear - formData.birthYear;
      if (age < 18) {
        errs.age = "L'âge minimum légal est de 18 ans.";
      }
    }
    
    if (formData.phone) {
      if (!formData.phone.startsWith('+225') || formData.phone.length < 13) {
        // Mock validation rule: Starts with +225 and has digits
        errs.phone = "Le format doit être +225 XXXXXXXXXX.";
      }
    }
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setSaving(true);
    
    setTimeout(() => {
      if (isNew) {
        const created = producersDB.create(formData as any);
        navigate(`/admin/producers/${created.id}`);
      } else {
        if (id) {
          producersDB.update(id, formData);
          navigate(`/admin/producers/${id}`);
        }
      }
      setSaving(false);
    }, 600);
  };

  const handleMergeComplete = (mergedData: Partial<Producer>) => {
    setShowMergeModal(false);
    // In reality, this would call an API to merge. 
    // Here we'll just apply the merged data to current form if it's new, or update existing.
    if (duplicateWarning) {
      producersDB.update(duplicateWarning.id, mergedData);
      navigate(`/admin/producers/${duplicateWarning.id}`);
    }
  };

  if (!isNew && !existingProducer) {
    return <div className="p-8 text-center mt-20 font-bold">Producteur introuvable</div>;
  }

  return (
    <div className="flex flex-col h-full bg-[var(--color-surface-1)]">
      {/* Top Header */}
      <div className="p-6 shrink-0 bg-[var(--color-surface-0)] border-b border-[var(--color-border)] shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-2 mb-2 text-sm text-[var(--color-ink-400)]">
          <button onClick={() => navigate(-1)} className="hover:text-[var(--color-ink-900)] flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" /> Annuler
          </button>
        </div>
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[var(--color-ink-900)] flex items-center gap-4">
            {isNew ? 'Nouveau Producteur' : `Modifier: ${existingProducer?.lastName} ${existingProducer?.firstName}`}
            {lastSaved && <span className="text-sm font-normal text-slate-400">Enregistré à {lastSaved}</span>}
          </h1>
          <Button onClick={handleSubmit} isLoading={saving}>
            Enregistrer
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 pb-24 relative">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto flex flex-col gap-8">
          
          {/* Error Summary */}
          {Object.keys(errors).length > 0 && (
             <AlertInline variant="error" title="Résumé des erreurs">
               <ul className="list-disc pl-4 mt-1">
                 {errors.phone && <li>Téléphone : {errors.phone}</li>}
                 {errors.age && <li>Âge : {errors.age}</li>}
               </ul>
             </AlertInline>
          )}

          {/* Duplicate Warning Sticky Banner */}
          {duplicateWarning && (
            <AlertInline
              variant="warning"
              title="Doublon potentiel détecté"
              className="sticky top-0 z-10 bg-amber-50 shadow-sm"
            >
              <p className="mb-3">
                Un producteur nommé <span className="font-bold">{duplicateWarning.lastName} {duplicateWarning.firstName}</span> existe déjà dans le village de <span className="font-bold">{duplicateWarning.village}</span>.
              </p>
              <div className="flex gap-3">
                <Button type="button" variant="secondary" className="bg-white" onClick={() => navigate(`/admin/producers/${duplicateWarning.id}`)}>Voir la fiche existante</Button>
                <Button type="button" variant="ghost" className="text-amber-700 hover:bg-amber-100" onClick={() => setShowMergeModal(true)}>Fusionner (Action grave)</Button>
              </div>
            </AlertInline>
          )}

          <section id="identity" className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
             <h2 className="font-semibold text-lg border-b border-[var(--color-border)] pb-3 mb-6">Informations Civiles</h2>
             <div className="grid grid-cols-2 gap-6">
                <Input 
                  label="Nom (Obligatoire)" 
                  value={formData.lastName || ''} 
                  onChange={e => setFormData({...formData, lastName: e.target.value})} 
                  required
                />
                <Input 
                  label="Prénoms (Obligatoire)" 
                  value={formData.firstName || ''} 
                  onChange={e => setFormData({...formData, firstName: e.target.value})} 
                  required
                />
                <div className="flex flex-col gap-1.5">
                  <Select 
                    label="Genre"
                    value={formData.gender}
                    onChange={e => setFormData({...formData, gender: e.target.value as any})}
                    options={[
                      { value: 'M', label: 'Homme' },
                      { value: 'F', label: 'Femme' }
                    ]}
                  />
                </div>
                <Input 
                  type="number"
                  label="Année de naissance" 
                  value={formData.birthYear || ''} 
                  onChange={e => setFormData({...formData, birthYear: parseInt(e.target.value) || undefined})} 
                  helpText="Min. 18 ans."
                  error={errors.age}
                />
                <Input 
                  label="Nationalité" 
                  value={formData.nationality || ''} 
                  onChange={e => setFormData({...formData, nationality: e.target.value})} 
                />
             </div>
          </section>

          <section id="contact" className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
             <h2 className="font-semibold text-lg border-b border-[var(--color-border)] pb-3 mb-6">Localisation & Contact</h2>
             <div className="grid grid-cols-2 gap-6">
                <Input 
                  type="tel"
                  label="Téléphone principal (Format +225...)" 
                  placeholder="+225"
                  value={formData.phone || ''} 
                  onChange={e => setFormData({...formData, phone: e.target.value})} 
                  error={errors.phone}
                />
                <div className="col-span-2 grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <Select 
                      label="Village (Obligatoire)"
                      value={formData.village || ''}
                      onChange={e => setFormData({...formData, village: e.target.value})}
                      required
                      options={[
                        { value: '', label: 'Sélectionner...' },
                        ...REFERENTIELS.villages.map(v => ({ value: v, label: v }))
                      ]}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Select 
                      label="Section Coopérative (Obligatoire)"
                      value={formData.section || ''}
                      onChange={e => setFormData({...formData, section: e.target.value})}
                      required
                      options={[
                        { value: '', label: 'Sélectionner...' },
                        ...REFERENTIELS.sections.map(s => ({ value: s, label: s }))
                      ]}
                    />
                  </div>
                </div>
             </div>
          </section>

          <section id="status" className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
             <h2 className="font-semibold text-lg border-b border-[var(--color-border)] pb-3 mb-6">Statut Administratif</h2>
             <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <Select 
                    label="Statut Métier"
                    value={formData.status}
                    onChange={e => setFormData({...formData, status: e.target.value as ProducerStatus})}
                    helpText="Un statut 'Inactif' ou 'Décédé' bloque les nouvelles assignations de missions terrain."
                    options={[
                      { value: 'Actif', label: 'Actif' },
                      { value: 'Inactif', label: 'Inactif' },
                      { value: 'Décédé', label: 'Décédé' },
                      { value: 'Sorti', label: 'Sorti' }
                    ]}
                  />
                </div>
             </div>
          </section>

        </form>
      </div>

      {showMergeModal && duplicateWarning && (
        <DuplicateMergeModal 
          producerA={existingProducer || { id: 'new', scinpaId: 'NOUVEAU', ...formData } as any} // Mocking current draft as A
          producerB={duplicateWarning}
          onClose={() => setShowMergeModal(false)}
          onMerge={handleMergeComplete}
        />
      )}
    </div>
  );
}
