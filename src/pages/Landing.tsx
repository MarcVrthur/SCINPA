import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[var(--color-surface-1)] flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-3xl font-bold text-[var(--color-brand-900)] mb-4">SCINPA AgriData — Prototypes</h1>
      <p className="text-[var(--color-ink-700)] max-w-lg mb-12">
        Bienvenue dans le prototype interactif. Ce projet implémente les deux écrans pivots définis dans vos spécifications, démontrant la cohabitation de l'architecture Back-Office (haute densité) et de l'architecture Terrain (offline-first).
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
        <div className="flex-1 bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Écran Pivot 1<br/><span className="text-[var(--color-ink-400)] text-base">Back-office</span></h2>
          <p className="text-sm text-[var(--color-ink-700)] mb-6 min-h-[60px]">
            File de validation et outil de "DiffViewer" (comparaison côte à côte). Représente le sas de données (Branch/Merge) de l'admin.
          </p>
          <Link to="/admin/validation" className="w-full">
            <Button className="w-full">Entrer en Back-Office</Button>
          </Link>
        </div>

        <div className="flex-1 bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Écran Pivot 2<br/><span className="text-[var(--color-ink-400)] text-base">Terrain (Mobile)</span></h2>
          <p className="text-sm text-[var(--color-ink-700)] mb-6 min-h-[60px]">
            Lecteur de formulaire et traceur de polygone (PolygonWalker) adaptés pour le soleil, à utiliser à une main ("Thumb zone").
          </p>
          <Link to="/field/missions" className="w-full">
            <Button className="w-full" variant="secondary">Entrer sur le Terrain</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
