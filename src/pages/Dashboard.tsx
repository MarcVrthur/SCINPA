import { useState } from 'react';
import { 
  Users, 
  Map as MapIcon, 
  FileCheck, 
  AlertTriangle,
  Calendar
} from 'lucide-react';
import { KPICard } from '@/components/ui/KPICard';
import { Button } from '@/components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = {
  "2026": [
    { name: 'Jan', cert: 400, noCert: 240 },
    { name: 'Fév', cert: 300, noCert: 139 },
    { name: 'Mar', cert: 200, noCert: 980 },
    { name: 'Avr', cert: 278, noCert: 390 },
    { name: 'Mai', cert: 189, noCert: 480 },
    { name: 'Juin', cert: 239, noCert: 380 },
  ],
  "2025": [
    { name: 'Jan', cert: 200, noCert: 500 },
    { name: 'Fév', cert: 210, noCert: 400 },
    { name: 'Mar', cert: 250, noCert: 300 },
    { name: 'Avr', cert: 270, noCert: 320 },
    { name: 'Mai', cert: 310, noCert: 290 },
    { name: 'Juin', cert: 350, noCert: 250 },
  ]
};

export default function Dashboard() {
  const [campaign, setCampaign] = useState<"2026" | "2025">("2026");

  const totalProducers = campaign === "2026" ? "4,821" : "3,950";
  const deltaProducers = campaign === "2026" ? "+12" : "+240";
  const totalParcelles = campaign === "2026" ? "5,102" : "4,210";

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-auto p-8">
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Tableau de Bord</h1>
          <p className="text-slate-500">Vue d'ensemble de la coopérative SCINPA.</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
          <Button 
            variant={campaign === "2025" ? "primary" : "ghost"} 
            className="text-sm px-3 py-1.5 h-auto text-slate-700 data-[active=true]:bg-indigo-600 data-[active=true]:text-white"
            onClick={() => setCampaign("2025")}
            data-active={campaign === "2025"}
          >
            Campagne 2025
          </Button>
          <Button 
            variant={campaign === "2026" ? "primary" : "ghost"} 
            className="text-sm px-3 py-1.5 h-auto text-slate-700 data-[active=true]:bg-indigo-600 data-[active=true]:text-white"
            onClick={() => setCampaign("2026")}
            data-active={campaign === "2026"}
          >
            Campagne 2026
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <KPICard 
          title="Producteurs actifs" 
          value={totalProducers} 
          delta={{ value: deltaProducers, trend: "up" }}
          icon={<Users className="w-5 h-5" />}
        />
        <KPICard 
          title="Parcelles géolocalisées" 
          value={totalParcelles} 
          delta={{ value: "+54", trend: "up" }}
          icon={<MapIcon className="w-5 h-5" />}
        />
        <KPICard 
          title="Missions terminées (30j)" 
          value="18" 
          delta={{ value: "Stable", trend: "neutral" }}
          icon={<FileCheck className="w-5 h-5" />}
        />
        <KPICard 
          title="Mises à jour à valider" 
          value="12" 
          icon={<AlertTriangle className="w-5 h-5 text-amber-500" />}
          className="border-amber-200 bg-amber-50/30 font-bold"
        />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm min-h-[300px]">
           <div className="flex justify-between items-center mb-4">
             <h3 className="text-lg font-bold text-slate-900">Progression des certifications ({campaign})</h3>
             <Button variant="secondary" className="text-xs h-8"><Calendar className="w-3 h-3 mr-1"/> Vue Mensuelle</Button>
           </div>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={data[campaign]}>
                 <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                 <YAxis fontSize={12} tickLine={false} axisLine={false} />
                 <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                 <Bar dataKey="cert" name="Certifiés" fill="#6366f1" radius={[4, 4, 0, 0]} />
                 <Bar dataKey="noCert" name="Non Certifiés" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm min-h-[300px] flex flex-col">
           <h3 className="text-lg font-bold text-slate-900 mb-4">Activité récente ({campaign})</h3>
           <div className="space-y-4 flex-1">
             {[1, 2, 3].map(i => (
                <div key={i} className="flex gap-3 items-start border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600 mt-1">U{i}</div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">Mise à jour validée</div>
                    <div className="text-xs text-slate-500 mt-0.5">Fiche P-{800+i} validée par Admin</div>
                  </div>
                </div>
             ))}
           </div>
           <Button variant="ghost" className="w-full mt-4 text-sm bg-slate-50 hover:bg-slate-100">Voir tout le journal</Button>
        </div>
      </div>
    </div>
  );
}
