import { Settings as SettingsIcon, Users, Database, Shield, Radio, Key } from 'lucide-react';

export default function Settings() {
  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-auto">
      <div className="p-8 max-w-5xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Administration & Paramètres</h1>
          <p className="text-sm text-slate-500">Configuration globale de la coopérative et du système.</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <SettingCard 
            icon={<Database className="w-6 h-6 text-indigo-600" />}
            title="Référentiels Métier"
            desc="Gérer les listes de villages, sections, cultures, variétés et certifications."
            color="indigo"
          />
          <SettingCard 
            icon={<Users className="w-6 h-6 text-emerald-600" />}
            title="Utilisateurs & Rôles"
            desc="Création des comptes agents, superviseurs et administrateurs. Révocation accès."
            color="emerald"
          />
          <SettingCard 
            icon={<SettingsIcon className="w-6 h-6 text-slate-600" />}
            title="Paramètres Généraux"
            desc="Règles métiers brutes, seuils d'alertes (âges, champs obligatoires)."
            color="slate"
          />
          <SettingCard 
            icon={<Shield className="w-6 h-6 text-blue-600" />}
            title="Journal d'Audit Transversal"
            desc="Historique immuable de toutes les actions système et data."
            color="blue"
          />
          <SettingCard 
            icon={<Radio className="w-6 h-6 text-amber-600" />}
            title="Migration & Imports"
            desc="Injection de fichiers Excel/KML existants. Dry runs et consolidation."
            color="amber"
          />
          <SettingCard 
            icon={<Key className="w-6 h-6 text-purple-600" />}
            title="Double Validation (SuperAdmin)"
            desc="Gérer les demandes de purge, fusion destructive et rollbacks majeurs."
            color="purple"
          />
        </div>
      </div>
    </div>
  );
}

function SettingCard({ icon, title, desc, color }: { icon: any, title: string, desc: string, color: string }) {
  const bgColors: Record<string, string> = {
    indigo: 'bg-indigo-50',
    emerald: 'bg-emerald-50',
    slate: 'bg-slate-100',
    blue: 'bg-blue-50',
    amber: 'bg-amber-50',
    purple: 'bg-purple-50',
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer group">
       <div className="flex gap-4">
          <div className={`w-12 h-12 rounded-lg ${bgColors[color]} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
            {icon}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg mb-1">{title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
          </div>
       </div>
    </div>
  );
}
