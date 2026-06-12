import { useState, useRef, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui/Avatar';
import { 
  LayoutDashboard, Users, Map, FileStack, CheckSquare, 
  Download, Settings, Bell, Search, ChevronRight 
} from 'lucide-react';

const MENU_ITEMS = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard, path: '/admin/dashboard' },
  { id: 'producers', label: 'Producteurs', icon: Users, path: '/admin/producers' },
  { id: 'parcelles', label: 'Parcelles & Carte', icon: Map, path: '/admin/parcelles' },
  { id: 'surveys', label: 'Surveys & Missions', icon: FileStack, path: '/admin/surveys' },
  { id: 'validation', label: 'Validation', icon: CheckSquare, path: '/admin/validation', badge: '12' },
  { id: 'exports', label: 'Exports', icon: Download, path: '/admin/exports' },
  { id: 'admin', label: 'Administration', icon: Settings, path: '/admin/settings' },
];

export default function AdminShell() {
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Compute breadcrumb depending on location
  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path.includes('/dashboard')) return ['Tableau de bord', 'Aperçu global'];
    if (path.includes('/producers')) return ['Producteurs', 'Gestion des producteurs'];
    if (path.includes('/parcelles')) return ['Parcelles & Carte', 'Système d\'Information Géographique'];
    if (path.includes('/surveys')) return ['Surveys & Missions', 'Gestion des formulaires'];
    if (path.includes('/validation')) return ['Validation', 'File d\'attente'];
    if (path.includes('/exports')) return ['Exports', 'Générateur d\'exports'];
    if (path.includes('/settings')) return ['Administration', 'Paramètres système'];
    return ['SCINPA', 'Accueil'];
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="flex h-screen bg-[var(--color-surface-1)] text-[var(--color-ink-900)] text-sm">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-800 text-white">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center font-bold mr-3">S</div>
          <span className="text-xl font-semibold tracking-tight text-white">SCINPA AgriData</span>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-4 space-y-1">
          {MENU_ITEMS.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.id}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group",
                  isActive 
                    ? "bg-indigo-600/10 text-indigo-400 font-medium" 
                    : "text-slate-400 hover:text-white"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-indigo-400" : "text-slate-400 group-hover:text-white")} />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className={cn(
                    "px-2 py-0.5 text-xs font-semibold rounded-full",
                    isActive ? "bg-indigo-500 text-white" : "bg-slate-800 text-slate-300 group-hover:text-white"
                  )}>
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-[var(--color-surface-0)] border-b border-[var(--color-border)] flex items-center justify-between px-8 shrink-0 z-50">
          <div className="flex items-center gap-2 text-[var(--color-ink-400)] text-sm">
            <span>{breadcrumbs[0]}</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[var(--color-ink-900)] font-medium">{breadcrumbs[1]}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-400)]" />
              <input 
                type="text" 
                placeholder="Rechercher producteur..." 
                className="pl-9 pr-4 py-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-1)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)] text-sm w-64"
              />
            </div>
            
            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-full hover:bg-[var(--color-surface-2)] transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5 text-[var(--color-ink-700)]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-slate-900">Notifications</h3>
                    <button className="text-xs text-indigo-600 hover:underline">Tout marquer comme lu</button>
                  </div>
                  <div className="max-h-96 overflow-y-auto w-full">
                    <div className="px-4 py-3 border-b border-slate-50 hover:bg-slate-50 cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 mt-1.5 bg-indigo-500 rounded-full shrink-0"></div>
                        <div>
                          <p className="text-sm text-slate-900 font-medium">Nouvelle soumission en conflit</p>
                          <p className="text-xs text-slate-500 mt-0.5">Le producteur N'Guessan Yao a un conflit de localisation.</p>
                          <p className="text-xs text-slate-400 mt-1">Il y a 5 min</p>
                        </div>
                      </div>
                    </div>
                    <div className="px-4 py-3 border-b border-slate-50 hover:bg-slate-50 cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 mt-1.5 bg-slate-300 rounded-full shrink-0"></div>
                        <div>
                          <p className="text-sm text-slate-900 font-medium">Export terminé</p>
                          <p className="text-xs text-slate-500 mt-0.5">L'export "Audit RAINFOREST 2026" est prêt au téléchargement.</p>
                          <p className="text-xs text-slate-400 mt-1">Il y a 2 heures</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-4 py-2 border-t border-slate-100 bg-slate-50 text-center">
                    <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium w-full text-center py-1">Voir toutes les notifications</button>
                  </div>
                </div>
              )}
            </div>

            <button className="rounded-full hover:ring-2 hover:ring-indigo-500 hover:ring-offset-2 transition-all">
              <Avatar initials="MA" size="sm" className="bg-indigo-100 text-indigo-700 border-indigo-200" />
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-hidden relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
