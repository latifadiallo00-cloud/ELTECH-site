export const APP_URL = 'https://eltech-pzmi.netlify.app/';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-slate-800/80 bg-[#0F172A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#accueil"
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          ELTECH
        </a>

        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0EA5E9] px-4 py-2 text-sm font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#38BDF8]"
        >
          Lancer ELTECH
        </a>
      </div>
    </header>
  );
}
