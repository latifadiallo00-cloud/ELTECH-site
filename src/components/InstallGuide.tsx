import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Monitor,
  MoreVertical,
  Share,
  Smartphone,
} from 'lucide-react';

const APP_URL = 'https://eltech-pzmi.netlify.app/';

const PLATFORMS = [
  {
    id: 'android',
    title: 'Sur Android (Chrome)',
    badge: 'Mobile',
    steps: [
      {
        index: '01',
        title: 'Ouvrir le lien',
        detail: 'Ouvrez ELTECH dans Google Chrome depuis le bouton ci-dessous.',
        icon: ExternalLink,
      },
      {
        index: '02',
        title: 'Menu trois points (⋮)',
        detail:
          'Appuyez sur les trois petits points en haut à droite de votre navigateur.',
        icon: MoreVertical,
      },
      {
        index: '03',
        title: "Installer l'application",
        detail:
          "Choisissez « Installer l'application » pour l'ajouter à votre écran d'accueil.",
        icon: Download,
      },
    ],
  },
  {
    id: 'ios',
    title: 'Sur iPhone / iOS (Safari)',
    badge: 'Mobile',
    steps: [
      {
        index: '01',
        title: 'Ouvrir le lien',
        detail: 'Ouvrez ELTECH dans Safari sur votre iPhone ou iPad.',
        icon: ExternalLink,
      },
      {
        index: '02',
        title: 'Bouton Partager',
        detail:
          "Appuyez sur l'icône Partager située en bas de l'écran Safari.",
        icon: Share,
      },
      {
        index: '03',
        title: "Sur l'écran d'accueil",
        detail:
          "Faites défiler le menu puis appuyez sur « Sur l'écran d'accueil ».",
        icon: Smartphone,
      },
    ],
  },
  {
    id: 'windows',
    title: 'Sur Windows / PC (Chrome ou Edge)',
    badge: 'Ordinateur',
    steps: [
      {
        index: '01',
        title: 'Ouvrir le lien',
        detail:
          'Ouvrez ELTECH dans Google Chrome ou Microsoft Edge sur votre ordinateur.',
        icon: ExternalLink,
      },
      {
        index: '02',
        title: "Icône d'installation",
        detail:
          "Cliquez sur l'icône d'installation à droite de la barre d'adresse (ou via le menu ⋮ / ⋯).",
        icon: Monitor,
      },
      {
        index: '03',
        title: 'Installer ELTECH',
        detail:
          "Confirmez en cliquant sur « Installer » pour lancer l'app depuis votre bureau ou menu Démarrer.",
        icon: Download,
      },
    ],
  },
];

export function InstallGuide() {
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(APP_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = APP_URL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2600);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  return (
    <section
      id="installation"
      className="scroll-mt-16 border-b border-slate-800/80 bg-[#0C1426] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#38BDF8]">
            Téléchargement et installation
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Installez ELTECH gratuitement sur tous vos appareils
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            ELTECH s&apos;installe en quelques secondes depuis votre navigateur
            sur téléphone comme sur ordinateur, sans passer par un store
            d&apos;applications.
          </p>
        </div>

        {/* Guide en 3 colonnes (Android, iOS, Windows / PC) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLATFORMS.map((platform) => (
            <div
              key={platform.id}
              className="flex flex-col rounded-2xl border border-slate-800 bg-[#131F36] p-6 sm:p-7"
            >
              <div className="flex flex-col gap-1 border-b border-slate-800 pb-5">
                <span className="font-mono text-xs text-slate-400">
                  {platform.badge} · 3 étapes
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {platform.title}
                </h3>
              </div>

              <ol className="mt-5 flex-1 divide-y divide-slate-800/80">
                {platform.steps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li
                      key={step.index}
                      className="flex items-start gap-3.5 py-4 first:pt-1 last:pb-1"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#38BDF8]">
                        <Icon className="h-4 w-4" strokeWidth={1.85} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {step.index}. {step.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>

        {/* Barre d'action directe sous le guide */}
        <div className="mt-8 flex flex-col gap-4 border-t border-slate-800/80 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs text-slate-400">Lien officiel de l&apos;application</p>
            <p className="mt-0.5 truncate font-mono text-sm text-slate-200">
              {APP_URL}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                copied
                  ? 'border-[#0EA5E9] bg-[#0EA5E9]/15 text-[#38BDF8]'
                  : 'border-slate-700 bg-[#131F36] text-slate-100 hover:border-slate-500 hover:text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#38BDF8]" />
                  Lien copié !
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-400" />
                  Copier le lien de l&apos;application
                </>
              )}
            </button>

            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0EA5E9] px-6 py-2.5 text-sm font-bold text-[#0F172A] transition-colors duration-150 hover:bg-[#38BDF8] whitespace-nowrap"
            >
              Lancer / Installer ELTECH
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
