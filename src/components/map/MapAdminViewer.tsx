import React from 'react';
import { MapContainer, TileLayer, Polygon, Popup, LayersControl, FeatureGroup } from 'react-leaflet';
import { EditControl } from 'react-leaflet-draw';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { MonoValue } from '@/components/ui/MonoValue';

// Appliquer les couleurs du Design System
const COLORS = {
  validated: '#15803D',
  staged: '#1D4ED8',
  conflict: '#7C3AED',
  protectedZone: '#B91C1C', // Red for EUDR protected zones
};

const MOCK_PARCELLES = [
  {
    id: '1',
    producerName: 'Kouassi Jean',
    producerId: 'PRD-7482-1A',
    culture: 'Cacao',
    area: 2.4,
    status: 'validated',
    coordinates: [
      [5.928, -4.215],
      [5.929, -4.215],
      [5.929, -4.213],
      [5.928, -4.213],
    ],
  },
  {
    id: '2',
    producerName: 'N\'Guessan Yao',
    producerId: 'PRD-8822-2C',
    culture: 'Cacao',
    area: 3.1,
    status: 'staged',
    overlap: true,
    coordinates: [
      [5.930, -4.216],
      [5.931, -4.216],
      [5.931, -4.214],
      [5.930, -4.214],
    ],
  },
];

const PROTECTED_ZONES = [
  {
    id: 'pz-1',
    name: 'Forêt classée d\'Agboville',
    coordinates: [
       [5.9305, -4.215],
       [5.932, -4.215],
       [5.932, -4.210],
       [5.9305, -4.210],
    ]
  }
];

export function MapAdminViewer() {
  const agbovilleCenter: [number, number] = [5.929, -4.214];

  const onCreated = (e: any) => {
    // Event handled here
  };

  return (
    <div className="w-full h-full relative z-0">
      <MapContainer 
        center={agbovilleCenter} 
        zoom={15} 
        style={{ width: '100%', height: '100%', zIndex: 0 }}
      >
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="OpenStreetMap">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Satellite (Esri)">
             <TileLayer
               attribution='Tiles &copy; Esri'
               url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
             />
          </LayersControl.BaseLayer>

          <LayersControl.Overlay checked name="Forêts Classées (EUDR)">
            <FeatureGroup>
               {PROTECTED_ZONES.map(pz => (
                 <Polygon 
                   key={pz.id} 
                   positions={pz.coordinates as [number, number][]} 
                   pathOptions={{ color: COLORS.protectedZone, fillColor: COLORS.protectedZone, fillOpacity: 0.4 }}
                 >
                   <Popup>
                      <div className="font-bold text-red-700">{pz.name}</div>
                      <div className="text-xs text-slate-500 mt-1">Zone strictement interdite (EUDR)</div>
                   </Popup>
                 </Polygon>
               ))}
            </FeatureGroup>
          </LayersControl.Overlay>

          <LayersControl.Overlay checked name="Éditeur de Polygones (Brouillons)">
            <FeatureGroup>
              <EditControl
                position="topleft"
                onCreated={onCreated}
                draw={{
                  rectangle: false,
                  circle: false,
                  circlemarker: false,
                  marker: true,
                  polyline: true,
                  polygon: {
                    allowIntersection: false,
                    drawError: {
                      color: '#e1e100',
                      message: '<strong>Erreur:</strong> le polygone ne peut pas s\'intersecter.'
                    },
                    shapeOptions: {
                      color: '#1D4ED8'
                    }
                  }
                }}
              />
            </FeatureGroup>
          </LayersControl.Overlay>

          <LayersControl.Overlay checked name="Parcelles Validées">
            <FeatureGroup>
               {MOCK_PARCELLES.filter(p => p.status === 'validated').map(p => (
                 <Polygon 
                   key={p.id} 
                   positions={p.coordinates as [number, number][]} 
                   pathOptions={{ color: COLORS.validated, fillColor: COLORS.validated, fillOpacity: 0.5 }}
                 >
                   <Popup>
                     <ParcellePopupContent parcelle={p} />
                   </Popup>
                 </Polygon>
               ))}
            </FeatureGroup>
          </LayersControl.Overlay>
          
          <LayersControl.Overlay checked name="Parcelles À Valider (Staging)">
            <FeatureGroup>
               {MOCK_PARCELLES.filter(p => p.status !== 'validated').map(p => (
                 <Polygon 
                   key={p.id} 
                   positions={p.coordinates as [number, number][]} 
                   pathOptions={{ color: p.overlap ? COLORS.conflict : COLORS.staged, fillColor: p.overlap ? COLORS.conflict : COLORS.staged, fillOpacity: 0.5 }}
                 >
                   <Popup>
                     <ParcellePopupContent parcelle={p} />
                   </Popup>
                 </Polygon>
               ))}
            </FeatureGroup>
          </LayersControl.Overlay>

        </LayersControl>
      </MapContainer>
      
      {/* Légende flottante */}
      <div className="absolute bottom-6 right-6 bg-white p-4 rounded-xl shadow-lg border border-slate-200 z-[1000] text-sm">
         <h4 className="font-bold text-slate-900 mb-2">Légende</h4>
         <div className="space-y-2">
            <div className="flex items-center gap-2"><span className="w-4 h-4 rounded border" style={{backgroundColor: COLORS.validated, opacity: 0.5, borderColor: COLORS.validated}}></span> Validé</div>
            <div className="flex items-center gap-2"><span className="w-4 h-4 rounded border" style={{backgroundColor: COLORS.staged, opacity: 0.5, borderColor: COLORS.staged}}></span> À valider (Staging)</div>
            <div className="flex items-center gap-2"><span className="w-4 h-4 rounded border" style={{backgroundColor: COLORS.conflict, opacity: 0.5, borderColor: COLORS.conflict}}></span> Conflit / Chevauchement</div>
            <div className="flex items-center gap-2"><span className="w-4 h-4 rounded border" style={{backgroundColor: COLORS.protectedZone, opacity: 0.5, borderColor: COLORS.protectedZone}}></span> Zone protégée (EUDR)</div>
         </div>
      </div>
    </div>
  );
}

function ParcellePopupContent({ parcelle }: { parcelle: any }) {
  return (
    <div className="min-w-[200px]">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-slate-900 m-0">{parcelle.producerName}</h3>
        <StatusBadge status={parcelle.status} className="scale-75 origin-top-right ml-2" />
      </div>
      <div className="text-xs text-slate-600 space-y-1 mb-3">
        <div className="flex justify-between"><span>ID:</span> <MonoValue className="text-[10px]">{parcelle.producerId}</MonoValue></div>
        <div className="flex justify-between"><span>Culture:</span> <strong>{parcelle.culture}</strong></div>
        <div className="flex justify-between"><span>Superficie:</span> <MonoValue className="text-[10px]">{parcelle.area} ha</MonoValue></div>
      </div>
      {parcelle.overlap && (
        <div className="bg-red-50 text-red-700 text-xs p-2 rounded border border-red-200 mb-3 font-medium">
          Alerte: Intersection détectée avec une forêt classée.
        </div>
      )}
      <a href={`/admin/producers/${parcelle.id}`} className="block w-full text-center bg-slate-100 hover:bg-slate-200 text-indigo-700 font-medium py-1.5 rounded transition-colors text-sm">
        Ouvrir la fiche
      </a>
    </div>
  );
}
