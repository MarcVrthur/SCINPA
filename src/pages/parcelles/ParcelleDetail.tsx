import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { MonoValue } from '@/components/ui/MonoValue';
import { ProvenancePill } from '@/components/ui/ProvenancePill';
import { ChevronLeft, Edit, Map as MapIcon, History, RotateCcw } from 'lucide-react';
import { MapContainer, TileLayer, Polygon, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Component to recenter map
function MapUpdater({ coordinates }: { coordinates: [number, number][] }) {
  const map = useMap();
  if (coordinates.length > 0) {
    map.setView(coordinates[0], 16);
  }
  return null;
}

// Mock DB 
const PARCELLES_DB = {
  getById: (id: string) => ({
    id,
    name: 'Champ Cacao Principal',
    culture: 'Cacao',
    producerName: 'Kouassi Konan Jean',
    producerId: 'PRD-7482-1A',
    declaredArea: 2.5,
    gpsArea: 2.4,
    status: 'validated',
    coordinates: [
      [5.928, -4.215],
      [5.929, -4.215],
      [5.929, -4.213],
      [5.928, -4.213]
    ],
    history: [
      { 
        id: '1', 
        date: '12 Juin 2026', 
        author: 'K. Martin', 
        device: 'Web App', 
        area: 2.4,
        coordinates: [
          [5.928, -4.215],
          [5.929, -4.215],
          [5.929, -4.213],
          [5.928, -4.213]
        ] 
      },
      { 
        id: '2', 
        date: '01 Jan 2025', 
        author: 'S. Toure', 
        device: 'Mobile', 
        area: 2.42,
        coordinates: [
          [5.928, -4.216],
          [5.929, -4.216],
          [5.929, -4.214],
          [5.928, -4.214]
        ] 
      }
    ]
  })
};

export default function ParcelleDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const parcelle = PARCELLES_DB.getById(id || '1');
  
  const [selectedVersionId, setSelectedVersionId] = useState(parcelle.history[0].id);
  
  const currentHistory = parcelle.history.find(h => h.id === selectedVersionId) || parcelle.history[0];
  const isLatestVersion = selectedVersionId === parcelle.history[0].id;

  return (
    <div className="flex flex-col h-full bg-[var(--color-surface-1)]">
      {/* Top Header */}
      <div className="p-6 shrink-0 bg-[var(--color-surface-0)] border-b border-[var(--color-border)] shadow-sm">
        <div className="flex items-center gap-2 mb-4 text-sm text-[var(--color-ink-400)]">
          <button onClick={() => navigate('/admin/parcelles')} className="hover:text-[var(--color-ink-900)] flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" /> Retour aux parcelles
          </button>
        </div>
        
        <div className="flex justify-between items-start">
          <div className="flex gap-4 items-center">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
               <MapIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[var(--color-ink-900)] mb-1 flex items-center gap-3">
                {parcelle.name}
                <StatusBadge status={parcelle.status as any} />
              </h1>
              <div className="flex items-center gap-3 text-sm text-[var(--color-ink-700)]">
                <span>Producteur: <a href={`/admin/producers/${parcelle.producerId}`} className="text-indigo-600 hover:underline">{parcelle.producerName}</a></span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost">
              <Edit className="w-4 h-4" /> Modifier
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 relative">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          <div className="grid grid-cols-3 gap-6">
            
            {/* Left Col: Info & History */}
            <div className="col-span-1 flex flex-col gap-6">
              <section className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--color-border)] pb-3">Attributs</h2>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-[var(--color-ink-400)] font-semibold mb-1">Culture</dt>
                    <dd>{parcelle.culture}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-ink-400)] font-semibold mb-1">Superficie Déclarée</dt>
                    <dd><MonoValue>{parcelle.declaredArea} ha</MonoValue></dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-ink-400)] font-semibold mb-1">Superficie GPS</dt>
                    <dd className="flex items-center gap-2">
                       <MonoValue className={`transition-colors ${isLatestVersion ? 'text-indigo-700 bg-indigo-50 border-indigo-200' : 'text-slate-700 bg-slate-50 border-slate-200'}`}>
                         {currentHistory.area} ha
                       </MonoValue>
                       {!isLatestVersion && <span className="text-xs text-amber-600 italic">Historique</span>}
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
                 <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--color-border)] pb-3"><History className="w-5 h-5 text-[var(--color-ink-400)]" /> Historique</h2>
                 <div className="relative pl-3 border-l-2 border-[var(--color-surface-2)] space-y-4">
                    {parcelle.history.map((hist, idx) => {
                      const isSelected = selectedVersionId === hist.id;
                      const isFirst = idx === 0;

                      return (
                      <div 
                        key={hist.id} 
                        className={`relative p-3 rounded-lg cursor-pointer transition-colors border ${isSelected ? 'bg-indigo-50 border-indigo-200' : 'bg-transparent border-transparent hover:bg-slate-50'}`}
                        onClick={() => setSelectedVersionId(hist.id)}
                      >
                        <div className={`absolute -left-[18px] top-4 w-2.5 h-2.5 rounded-full border-2 border-white ${isFirst ? 'bg-[var(--color-brand-500)]' : 'bg-[var(--color-surface-2)]'}`} />
                        <div className="text-sm font-bold text-[var(--color-ink-900)] mb-1 flex items-center gap-2">
                          Version polygone {parcelle.history.length - idx}
                          {isFirst && <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded uppercase uppercase font-bold">Actuelle</span>}
                        </div>
                        <div className="text-xs mb-2 text-slate-600">Sup: <MonoValue className="!p-0 !bg-transparent">{hist.area} ha</MonoValue></div>
                        <div className="mt-2 text-xs">
                          <ProvenancePill author={hist.author} date={hist.date} device={hist.device} />
                        </div>
                      </div>
                    )})}
                 </div>
              </section>
            </div>

            {/* Right Col: Map */}
            <div className="col-span-2 flex flex-col gap-6">
              <section className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] shadow-sm overflow-hidden h-full min-h-[500px] flex flex-col relative">
                <div className="p-4 border-b border-[var(--color-border)] flex justify-between items-center bg-white z-[1000] shadow-sm relative">
                   <h2 className="font-bold flex items-center gap-2"><MapIcon className="w-4 h-4 text-slate-500" /> Contour Géo-référencé {isLatestVersion ? '' : '(Version Historique)'}</h2>
                   <div className="flex gap-2">
                      {!isLatestVersion ? (
                        <Button variant="primary" className="text-xs h-8 bg-amber-600 hover:bg-amber-700 text-white border-none">
                          <RotateCcw className="w-3 h-3 mr-1" /> Restaurer cette version
                        </Button>
                      ) : (
                        <Button variant="secondary" className="text-xs h-8">Modifier les sommets</Button>
                      )}
                   </div>
                </div>
                <div className="flex-1 relative z-0">
                  <MapContainer center={currentHistory.coordinates[0] as [number, number]} zoom={16} zoomControl={true} style={{ height: '100%', width: '100%', zIndex: 0 }}>
                    <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" />
                    <MapUpdater coordinates={currentHistory.coordinates as [number, number][]} />
                    
                    {/* Outline of the active version but greyed if not selected */}
                    {parcelle.history.filter(h => h.id !== selectedVersionId).map((v) => (
                      <Polygon 
                        key={v.id}
                        positions={v.coordinates as [number, number][]} 
                        pathOptions={{ color: '#94a3b8', fillColor: '#94a3b8', fillOpacity: 0.2, dashArray: '4' }} 
                      />
                    ))}

                    <Polygon 
                      positions={currentHistory.coordinates as [number, number][]} 
                      pathOptions={{ 
                        color: isLatestVersion ? '#15803D' : '#f59e0b', 
                        fillColor: isLatestVersion ? '#15803D' : '#f59e0b', 
                        fillOpacity: 0.5 
                      }} 
                    />
                  </MapContainer>
                </div>
              </section>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
