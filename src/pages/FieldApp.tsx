import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { MonoValue } from '@/components/ui/MonoValue';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ChevronLeft, Save, MapPin, Play, Pause, Square, Map, Crosshair, Check, Download, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FieldApp() {
  const navigate = useNavigate();
  // Simple state machine for the form player
  const [step, setStep] = useState<number>(0); 
  const [isRecording, setIsRecording] = useState(false);
  const [recordedArea, setRecordedArea] = useState<number | null>(null);
  const [missionsDownloaded, setMissionsDownloaded] = useState<Record<string, boolean>>({
    'm-1': false,
    'm-2': true
  });
  const [isDownloading, setIsDownloading] = useState<string | null>(null);

  const handleDownload = (id: string) => {
    setIsDownloading(id);
    setTimeout(() => {
      setMissionsDownloaded(prev => ({ ...prev, [id]: true }));
      setIsDownloading(null);
    }, 2000);
  };

  // Auto-save mock effect
  const [lastSaved, setLastSaved] = useState<string>('');
  
  useEffect(() => {
    if (step > 0 && step < 4) {
      const timer = setTimeout(() => {
        setLastSaved(new Date().toLocaleTimeString().slice(0, 5));
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [step, isRecording]);

  if (step === 0) {
    // Mission Entry Screen
    return (
      <div className="p-4 flex flex-col gap-6 animate-in fade-in">
        <div>
          <h1 className="text-2xl font-bold mt-2">Missions assignées</h1>
          <p className="text-slate-500 text-sm">Téléchargez les missions pour travailler hors-ligne.</p>
        </div>

        <div className="flex flex-col gap-4">
          {/* Mission 1 */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4 relative overflow-hidden">
             {!missionsDownloaded['m-1'] && (
               <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-amber-100 to-transparent pointer-events-none" />
             )}
             <div className="flex justify-between items-start">
               <div>
                 <h2 className="font-bold text-lg text-slate-900 leading-tight">Campagne 2026<br/>Secteur Agboville</h2>
                 <p className="text-slate-500 text-sm mt-1">12 producteurs • M.A.J Annuelle</p>
               </div>
               {missionsDownloaded['m-1'] ? (
                 <StatusBadge status="staged" />
               ) : (
                 <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Non téléchargé</span>
               )}
             </div>

             {missionsDownloaded['m-1'] ? (
                <div className="flex flex-col gap-2">
                  <div className="bg-emerald-50 text-emerald-800 text-xs px-3 py-2 rounded-lg font-medium flex items-center gap-1.5 border border-emerald-100">
                     <CheckCircle className="w-4 h-4 text-emerald-600" /> Données et carte disponibles hors-ligne.
                  </div>
                  <Button className="w-full mt-2 py-6 text-base shadow-md" onClick={() => setStep(1)}>Démarrer la collecte</Button>
                </div>
             ) : (
                <Button 
                  variant="secondary" 
                  className="w-full mt-2" 
                  onClick={() => handleDownload('m-1')}
                  disabled={isDownloading === 'm-1'}
                >
                  {isDownloading === 'm-1' ? (
                    <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin" /> Téléchargement...</span>
                  ) : (
                    <span className="flex items-center gap-2"><Download className="w-4 h-4" /> Télécharger la mission (14 MB)</span>
                  )}
                </Button>
             )}
          </div>

          {/* Mission 2 */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4 relative overflow-hidden opacity-75">
             <div className="flex justify-between items-start">
               <div>
                 <h2 className="font-bold text-lg text-slate-900 leading-tight">Audit Rainforest<br/>Secteur Rubino</h2>
                 <p className="text-slate-500 text-sm mt-1">45 producteurs • Polygones</p>
               </div>
               <StatusBadge status="validated" />
             </div>

             <div className="flex flex-col gap-2">
               <div className="bg-slate-50 text-slate-600 text-xs px-3 py-2 rounded-lg font-medium border border-slate-100">
                  Mission clôturée le 10 Mai 2026.
               </div>
             </div>
          </div>

        </div>
      </div>
    );
  }

  if (step === 4) {
    // Success Screen
    return (
      <div className="p-4 flex flex-col items-center justify-center h-[calc(100dvh-120px)] gap-6 text-center animate-in zoom-in-95 duration-300">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-inner">
          <Save className="w-12 h-12" />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-2 text-slate-900">Enregistré localement</h2>
          <p className="text-slate-500 text-base max-w-xs mx-auto leading-relaxed">
            La soumission est conservée sur l'appareil. Elle sera synchronisée à la reconnexion au réseau.
          </p>
        </div>
        <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-4 text-sm font-medium w-full max-w-sm mt-4">
          N'effacez pas les données de votre navigateur.
        </div>
        <Button className="w-full max-w-sm mt-auto py-6" variant="secondary" onClick={() => setStep(0)}>
          Retour aux missions
        </Button>
      </div>
    );
  }

  // --- Form Player Shell ---
  return (
    <div className="flex flex-col h-[calc(100dvh-112px)] bg-[var(--color-surface-0)] relative">
      
      {/* Top Progress */}
      <div className="h-14 border-b border-[var(--color-border)] flex items-center px-4 shrink-0 bg-[var(--color-surface-1)] shadow-sm z-10">
        <button className="p-2 -ml-2 text-slate-400 hover:text-slate-900 transition-colors" onClick={() => setStep(prev => prev - 1)}>
          <ChevronLeft className="w-7 h-7" />
        </button>
        <div className="flex-1 text-center">
          <span className="font-bold text-[17px] text-slate-900">Nouveau Producteur</span>
        </div>
        <div className="w-12 text-right font-mono text-sm text-[var(--color-ink-400)] bg-slate-100 px-2 py-1 rounded-md font-bold">
          {step}/3
        </div>
      </div>

      {/* Main Question Area */}
      <div className="flex-1 overflow-y-auto p-5 flex flex-col pb-6">
        
        {step === 1 && (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
              <h2 className="text-2xl font-bold mb-2 text-slate-900">Informations Générales</h2>
              <p className="text-base text-slate-500">Vérifiez et complétez les informations du producteur.</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex flex-col gap-2">
                <label className="font-bold text-base text-slate-700">Nom complet <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input type="text" defaultValue="Kouassi Konan Jean" disabled className="w-full px-4 text-lg min-h-[56px] rounded-xl border border-slate-200 bg-slate-50 text-slate-900 shadow-sm" />
                  <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-200 px-2 py-1 rounded">Verrouillé</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-bold text-base text-slate-700">Année de naissance</label>
                <input type="number" placeholder="ex: 1980" className="w-full px-4 text-lg min-h-[56px] rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 bg-white text-slate-900 shadow-sm transition-all" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-bold text-base text-slate-700">Téléphone Principal <span className="text-red-500">*</span></label>
                <div className="flex gap-2">
                  <span className="inline-flex items-center justify-center px-4 bg-slate-50 border border-slate-200 rounded-xl font-mono text-lg text-slate-600 font-bold">+225</span>
                  <input type="tel" className="flex-1 px-4 text-lg min-h-[56px] rounded-xl border border-slate-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 bg-white text-slate-900 shadow-sm transition-all" />
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-2xl font-bold mb-4 text-slate-900">Tracer le contour</h2>
            
            <div className="flex items-center gap-3 mb-4 bg-emerald-50 p-3 border border-emerald-200 rounded-xl shadow-sm">
               <Crosshair className="w-6 h-6 text-emerald-600 shrink-0" />
               <div className="flex flex-col">
                 <span className="font-bold text-slate-900 text-sm">Précision actuelle : <MonoValue>± 3.2 m</MonoValue></span>
                 <span className="text-emerald-700 text-xs font-medium">Signal GPS optimal.</span>
               </div>
            </div>

            <div className="flex-1 relative bg-[#DFE6D5] rounded-2xl overflow-hidden border-2 border-slate-200 mb-4 shadow-inner min-h-[300px]">
               {/* Map Fake Background */}
               <div className="absolute inset-0 pattern-grid opacity-20"></div>
               <Map className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-[#A0B09A]" />
               
               {isRecording && (
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <StatusBadge status="recording" />
                    <div className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-full font-mono font-bold text-lg text-slate-900 shadow-sm border border-slate-200">
                      12 pts
                    </div>
                  </div>
               )}

               {recordedArea !== null && !isRecording && (
                 <div className="absolute inset-0 bg-black/20 flex items-center justify-center backdrop-blur-sm">
                    <div className="bg-white p-6 rounded-2xl shadow-xl border-2 border-indigo-600 text-center animate-in zoom-in-95">
                       <h3 className="font-bold text-xl mb-2 text-slate-900">Polygone fermé</h3>
                       <MonoValue className="text-3xl text-indigo-700 bg-indigo-50 px-4 py-2 rounded-xl inline-block">{recordedArea} ha</MonoValue>
                    </div>
                 </div>
               )}
            </div>

            {/* Polygon Actions */}
            <div className="grid grid-cols-2 gap-3 pb-2 shrink-0 mt-auto">
               {recordedArea ? (
                  <Button variant="secondary" className="col-span-2 min-h-[56px] text-base" onClick={() => setRecordedArea(null)}>
                    Recommencer le tracé
                  </Button>
               ) : !isRecording ? (
                  <Button className="col-span-2 min-h-[56px] text-lg font-bold shadow-md" onClick={() => setIsRecording(true)}>
                    <Play className="w-6 h-6 mr-2" /> Démarrer la marche
                  </Button>
               ) : (
                  <>
                     <Button variant="danger" className="min-h-[56px] text-base font-bold" onClick={() => setIsRecording(false)}>
                       <Square className="w-5 h-5 mr-1" /> Interrompre
                     </Button>
                     <Button className="min-h-[56px] text-base font-bold shadow-md bg-emerald-600 hover:bg-emerald-700" onClick={() => { setIsRecording(false); setRecordedArea(1.42); }}>
                       <Check className="w-5 h-5 mr-1" /> Terminer
                     </Button>
                  </>
               )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
              <h2 className="text-2xl font-bold mb-2 text-slate-900">Résumé</h2>
              <p className="text-base text-slate-500">Vérifiez une dernière fois avant de finaliser le formulaire.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500 font-medium text-sm w-1/3">Producteur</span>
                <span className="font-bold text-slate-900 text-right">Nouveau Producteur</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500 font-medium text-sm w-1/3">Superficie GPS</span>
                <MonoValue className="font-bold text-indigo-700 bg-indigo-50 border-transparent text-base">{recordedArea || 0} ha</MonoValue>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium text-sm w-1/3">Statut</span>
                <StatusBadge status="draft" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Actions */}
      <div className="p-4 bg-white border-t border-slate-200 flex flex-col gap-2 shrink-0 shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.05)] z-20">
        <div className="flex justify-between items-center text-[12px] text-slate-400 mb-1 px-1 font-medium">
          {lastSaved && <span className="flex items-center gap-1"><Save className="w-3 h-3" /> Enregistré {lastSaved}</span>}
          <span>Hors-ligne</span>
        </div>
        <Button 
          className="w-full text-lg min-h-[56px] font-bold shadow-md"
          disabled={step === 2 && isRecording}
          onClick={() => setStep(prev => prev + 1)}
        >
          {step === 3 ? 'Soumettre le formulaire' : 'Suivant'}
        </Button>
      </div>

      <style>{`
        .pattern-grid {
           background-image: linear-gradient(to right, #ccc 1px, transparent 1px), linear-gradient(to bottom, #ccc 1px, transparent 1px);
           background-size: 20px 20px;
        }
      `}</style>
    </div>
  );
}
