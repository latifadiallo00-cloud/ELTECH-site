import { ArrowDownRight } from 'lucide-react';
import { MediaFrame } from './MediaFrame';

const HERO_WATCH_SRC = '/src/assets/images/eltech_hero_watch_1798727225675.jpg';

const KEY_FIGURES = [
  { value: '17', label: 'Leçons bilingues FR / EN' },
  { value: '8', label: 'Mini-jeux éducatifs' },
  { value: '3D', label: 'Atelier et montre industrielle' },
  { value: '30 min', label: "D'essai gratuit immédiat" },
];

const QUICK_NAV_BUTTONS = [
  {
    label: 'Présentation',
    href: '#fonctionnalites',
    primary: true,
  },
  {
    label: 'Téléchargement et installation',
    href: '#installation',
    primary: false,
  },
  {
    label: 'Avis',
    href: '#avis',
    primary: false,
  },
];

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative scroll-mt-16 border-b border-slate-800/80 pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne texte principale — ordre vertical strict */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-slate-400">
              By EL-SOLUTIONS
            </p>

            <h1
              className="mt-3 font-display font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)', lineHeight: 1.08 }}
            >
              Play Learn Engineer
            </h1>

            <p className="mt-3 font-display text-lg font-semibold text-[#38BDF8] sm:text-xl">
              Application mobile d&apos;anglais industriel
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Apprenez l&apos;anglais technique et industriel en jouant sur votre
              téléphone. Progressez grâce à 17 leçons bilingues, 8 mini-jeux
              rapides, des duels en temps réel et une montre industrielle 3D
              interactive.
            </p>

            {/* 3 boutons bien visibles côte à côte (ou empilés sur mobile) */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {QUICK_NAV_BUTTONS.map((btn) => (
                <a
                  key={btn.href}
                  href={btn.href}
                  className={`inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-150 active:scale-[0.99] whitespace-nowrap sm:text-base ${
                    btn.primary
                      ? 'bg-[#0EA5E9] text-[#0F172A] shadow-lg shadow-[#0EA5E9]/20 hover:bg-[#38BDF8]'
                      : 'border border-slate-700 bg-[#131F36] text-slate-100 hover:border-[#0EA5E9] hover:text-white'
                  }`}
                >
                  {btn.label}
                  <ArrowDownRight
                    className={`h-4 w-4 shrink-0 ${
                      btn.primary ? 'text-[#0F172A]' : 'text-[#38BDF8]'
                    }`}
                    strokeWidth={2.2}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Colonne visuelle dominante */}
          <div className="lg:col-span-5">
            <MediaFrame
              src={HERO_WATCH_SRC}
              alt="Montre industrielle 3D ELTECH en titane brossé avec cadran mécanique squelette bleu électrique"
              className="aspect-[4/3] h-full w-full rounded-2xl shadow-2xl shadow-black/40 lg:aspect-auto lg:min-h-[360px]"
              imgClassName="object-center"
              fallbackLabel="ELTECH · Montre industrielle 3D"
            />
          </div>
        </div>

        {/* Bandeau de repères chiffrés en pleine largeur sous le split */}
        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-slate-800/80 pt-8 sm:mt-14 lg:grid-cols-4 lg:gap-8">
          {KEY_FIGURES.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <dt className="font-mono text-2xl font-medium tracking-tight text-white tabular-nums sm:text-3xl">
                {item.value}
              </dt>
              <dd className="text-sm text-slate-400">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
