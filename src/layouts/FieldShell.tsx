import { Link, Outlet, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Map, RefreshCw, UserCircle, Wifi } from 'lucide-react';

export default function FieldShell() {
  const location = useLocation();

  return (
    <div className="field flex flex-col h-[100dvh] w-full bg-[var(--color-surface-1)] overflow-hidden">
      {/* Network / Sync Banner (Always visible) */}
      <div className="h-10 bg-[var(--color-surface-0)] border-b border-[var(--color-border)] flex items-center justify-center gap-3 px-4 shrink-0 shadow-sm z-20">
        <Wifi className="w-4 h-4 text-[var(--color-state-validated)]" />
        <span className="font-medium text-sm text-[var(--color-ink-700)]">En ligne</span>
        <span className="text-[var(--color-ink-400)] text-sm">•</span>
        <span className="text-sm text-[var(--color-ink-700)]">3 en attente</span>
      </div>

      {/* Main Mobile Content */}
      <main className="flex-1 overflow-y-auto relative bg-[var(--color-surface-1)]">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="h-[72px] bg-[var(--color-surface-0)] border-t border-[var(--color-border)] flex items-center justify-around shrink-0 pb-safe">
        <Link 
          to="/field/missions" 
          className={cn(
            "flex flex-col items-center justify-center gap-1 w-full h-full",
            location.pathname.includes('/missions') ? "text-[var(--color-brand-700)]" : "text-[var(--color-ink-400)]"
          )}
        >
          <Map className="w-6 h-6" />
          <span className="text-[11px] font-medium">Missions</span>
        </Link>
        <Link 
          to="/field/sync" 
          className={cn(
            "flex flex-col items-center justify-center gap-1 w-full h-full relative",
            location.pathname.includes('/sync') ? "text-[var(--color-brand-700)]" : "text-[var(--color-ink-400)]"
          )}
        >
          <div className="relative">
            <RefreshCw className="w-6 h-6" />
            <span className="absolute -top-1 -right-2 bg-[var(--color-state-pending)] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-white">
              3
            </span>
          </div>
          <span className="text-[11px] font-medium">À synchroniser</span>
        </Link>
        <Link 
          to="/field/profile" 
          className={cn(
            "flex flex-col items-center justify-center gap-1 w-full h-full",
            location.pathname.includes('/profile') ? "text-[var(--color-brand-700)]" : "text-[var(--color-ink-400)]"
          )}
        >
          <UserCircle className="w-6 h-6" />
          <span className="text-[11px] font-medium">Profil</span>
        </Link>
      </nav>
    </div>
  );
}
