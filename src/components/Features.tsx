import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { MediaFrame } from './MediaFrame';

const APP_URL = 'https://eltech-pzmi.netlify.app/';
const LESSONS_IMG = '/src/assets/images/eltech_lessons_mobile_1798727226095.jpg';
const WORKSHOP_IMG = '/src/assets/images/eltech_workshop_3d_1798727226116.jpg';
const DUELS_IMG = '/src/assets/images/eltech_duels_arena_1798727226057.jpg';

const SAMPLE_TERMS = [
  {
    id: 'torque',
    en: 'Torque wrench',
    fr: 'Clé dynamométrique',
    context: 'Maintenance mécanique · Leçon 04',
  },
  {
    id: 'circuit',
    en: 'Circuit breaker',
    fr: 'Disjoncteur',
    context: 'Électricité industrielle · Leçon 09',
  },
  {
    id: 'gasket',
    en: 'Sealing gasket',
    fr: "Joint d'étanchéité",
    context: 'Assemblage et fiabilité · Leçon 13',
  },
];

const WATCH_LAYERS = [
  {
    id: 'bezel',
    title: 'Lunette saphir',
    english: 'Sapphire crystal bezel',
    detail:
      "Protection optique et mécanique haute résistance. Identifiez les termes d'étanchéité, d'usinage et de tolérance directement sur la pièce.",
  },
  {
    id: 'geartrain',
    title: "Train d'engrenages",
    english: 'Interlocking gear train',
    detail:
      'Transmission du mouvement et rapport de démultiplication. Associez chaque pignon et pivot à son vocabulaire exact en anglais.',
  },
  {
    id: 'gasket',
    title: "Joint d'étanchéité",
    english: 'Protective sealing gasket',
    detail:
      "Contrôle de pression et maintenance préventive. Comprenez les consignes d'inspection technique utilisées sur le terrain.",
  },
];

const RANKING_TRACKS = [
  { label: 'Maintenance & outillage', scope: 'Série hebdomadaire' },
  { label: 'Électricité & automatisme', scope: 'Duels directs' },
  { label: 'Sécurité & consignation', scope: 'Quiz chronométrés' },
];

export function Features() {
  const [selectedTerm, setSelectedTerm] = useState(SAMPLE_TERMS[0].id);
  const [selectedLayer, setSelectedLayer] = useState(WATCH_LAYERS[1].id);

  const activeTerm =
    SAMPLE_TERMS.find((item) => item.id === selectedTerm) ?? SAMPLE_TERMS[0];
  const activeLayer =
    WATCH_LAYERS.find((item) => item.id === selectedLayer) ?? WATCH_LAYERS[0];

  return (
    <section
      id="fonctionnalites"
      className="scroll-mt-16 border-b border-slate-800/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#38BDF8]">Fonctionnalités</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tout ce qu&apos;il faut pour maîtriser l&apos;anglais d&apos;atelier
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Conçue pour des sessions courtes sur téléphone, ELTECH réunit
            vocabulaire métier, pratique ludique et manipulation 3D. Testez
            librement pendant 30 minutes d&apos;essai gratuit.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 01. 17 leçons bilingues */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#131F36] lg:col-span-7">
            <MediaFrame
              src={LESSONS_IMG}
              alt="Outils de précision industrielle et smartphone sur plan technique bleu nuit"
              className="aspect-[16/9] w-full rounded-none border-x-0 border-t-0"
              fallbackLabel="17 leçons bilingues"
            />
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="font-mono text-xs text-slate-400 tabular-nums">
                01. Parcours structuré
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                17 leçons bilingues
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Des fiches claires français / anglais centrées sur le quotidien
                technique : outillage, électricité, sécurité, maintenance et
                lecture de consignes industrielles.
              </p>

              {/* Sélecteur interactif d'aperçu vocabulaire */}
              <div className="mt-6 border-t border-slate-800 pt-5">
                <div
                  className="flex flex-wrap gap-1.5"
                  role="tablist"
                  aria-label="Aperçu de vocabulaire technique"
                >
                  {SAMPLE_TERMS.map((term) => {
                    const active = term.id === selectedTerm;
                    return (
                      <button
                        key={term.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedTerm(term.id)}
                        className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                          active
                            ? 'bg-[#0EA5E9] text-[#0F172A]'
                            : 'bg-[#0F172A] text-slate-300 hover:text-white'
                        }`}
                      >
                        {term.en}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <p className="font-display text-lg font-semibold text-white">
                    {activeTerm.fr}
                  </p>
                  <p className="text-xs text-slate-400">{activeTerm.context}</p>
                </div>
              </div>
            </div>
          </article>

          {/* 02. 8 mini-jeux éducatifs */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#131F36] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-slate-400 tabular-nums">
                02. Apprentissage actif
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                8 mini-jeux éducatifs
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Ancrez durablement chaque terme technique sans révision
                monotone grâce à des défis courts jouables en quelques minutes.
              </p>

              <ul className="mt-8 divide-y divide-slate-800 border-t border-slate-800">
                <li className="py-4">
                  <p className="text-sm font-semibold text-white">
                    Association rapide FR / EN
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Reliez chaque outil ou composant à sa traduction exacte
                    sous chronomètre.
                  </p>
                </li>
                <li className="py-4">
                  <p className="text-sm font-semibold text-white">
                    Diagnostic de consignes
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Repérez le bon verbe d&apos;action face à une panne ou une
                    alerte atelier.
                  </p>
                </li>
                <li className="py-4">
                  <p className="text-sm font-semibold text-white">
                    Défis de précision
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Enchaînez les bonnes réponses pour consolider vos réflexes
                    linguistiques.
                  </p>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <p className="font-mono text-2xl font-medium text-white tabular-nums">
                8 jeux · 30 min offertes
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Accès immédiat dès votre premier lancement
              </p>
            </div>
          </article>

          {/* 03. Atelier et montre industrielle 3D (Mise en avant pleine largeur) */}
          <article
            id="atelier"
            className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-800 bg-[#131F36] lg:col-span-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <MediaFrame
                src={WORKSHOP_IMG}
                alt="Vue éclatée 3D de la montre industrielle ELTECH montrant lunette saphir, engrenages et joint d'étanchéité"
                className="aspect-[16/10] h-full w-full rounded-none border-x-0 border-t-0 lg:border-b-0 lg:border-r lg:border-slate-800"
                fallbackLabel="Atelier et montre industrielle 3D"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <p className="font-mono text-xs text-slate-400 tabular-nums">
                03. Exploration interactive
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Atelier et montre industrielle 3D
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Observez une montre mécanique industrielle en volume et
                associez visuellement chaque sous-ensemble à son appellation
                française et anglaise.
              </p>

              {/* Sélecteur de couches 3D */}
              <div className="mt-6">
                <div
                  className="flex flex-wrap gap-1.5"
                  role="tablist"
                  aria-label="Sous-ensembles de la montre 3D"
                >
                  {WATCH_LAYERS.map((layer) => {
                    const active = layer.id === selectedLayer;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedLayer(layer.id)}
                        className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                          active
                            ? 'bg-[#0EA5E9] text-[#0F172A]'
                            : 'bg-[#0F172A] text-slate-300 hover:text-white'
                        }`}
                      >
                        {layer.title}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 border-t border-slate-800 pt-4">
                  <p className="font-mono text-xs text-[#38BDF8]">
                    {activeLayer.english}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {activeLayer.detail}
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* 04. Duels en temps réel */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#131F36] lg:col-span-6">
            <MediaFrame
              src={DUELS_IMG}
              alt="Deux mécanismes de précision en acier brossé illustrant les duels ELTECH en temps réel"
              className="aspect-[16/10] w-full rounded-none border-x-0 border-t-0"
              fallbackLabel="Duels en temps réel"
            />
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs text-slate-400 tabular-nums">
                04. Compétition en direct
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Duels en temps réel
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Affrontez d&apos;autres apprenants en simultané sur des séries de
                questions techniques. Chaque seconde compte pour prendre
                l&apos;avantage et retenir le vocabulaire sous pression.
              </p>
            </div>
          </article>

          {/* 05. Classement */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#131F36] p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="font-mono text-xs text-slate-400 tabular-nums">
                05. Progression mesurable
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Classement
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Suivez votre évolution au fil des leçons, des mini-jeux et des
                duels. Comparez vos scores avec les autres utilisateurs pour
                garder un rythme régulier.
              </p>

              <dl className="mt-8 divide-y divide-slate-800 border-t border-slate-800">
                {RANKING_TRACKS.map((track) => (
                  <div
                    key={track.label}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <dt className="text-sm font-medium text-white">
                      {track.label}
                    </dt>
                    <dd className="text-xs text-slate-400 whitespace-nowrap">
                      {track.scope}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-white">
                  30 minutes d&apos;essai gratuit
                </p>
                <p className="text-xs text-slate-400">
                  Découvrez l&apos;ensemble des modules avant de vous décider.
                </p>
              </div>
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#38BDF8]"
              >
                Essayer ELTECH
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
