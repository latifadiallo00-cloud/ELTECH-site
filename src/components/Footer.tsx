import { ExternalLink } from 'lucide-react';

const APP_URL = 'https://eltech-pzmi.netlify.app/';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#0B1221] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-bold tracking-tight text-white">
            ELTECH
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Play Learn Engineer · Créée par EL-SOLUTIONS
          </p>
        </div>

        <nav
          aria-label="Liens de pied de page"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400"
        >
          <a
            href="#accueil"
            className="transition-colors hover:text-white whitespace-nowrap"
          >
            Présentation
          </a>
          <a
            href="#installation"
            className="transition-colors hover:text-white whitespace-nowrap"
          >
            Téléchargement et installation
          </a>
          <a
            href="#avis"
            className="transition-colors hover:text-white whitespace-nowrap"
          >
            Avis
          </a>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] transition-colors hover:text-white whitespace-nowrap"
          >
            Ouvrir l&apos;app
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </nav>

        <p className="text-xs text-slate-500">
          © 2026 EL-SOLUTIONS. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
