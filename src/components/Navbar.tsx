import { useState } from 'react';
import { Menu, Sprout, X } from 'lucide-react';
import type { AppPage, Language } from '../types';
import { getTranslations } from '../i18n/translations';

interface NavbarProps {
  currentPage: AppPage;
  language: Language;
  onNavigate: (page: AppPage) => void;
}

export function Navbar({ currentPage, language, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = getTranslations(language);

  const primaryLinks: { page: AppPage; label: string }[] = [
    { page: 'dashboard', label: t.nav.dashboard },
    { page: 'library', label: t.nav.library },
    { page: 'doctor', label: t.nav.doctor },
    { page: 'history', label: t.nav.history },
    { page: 'settings', label: t.nav.settings },
  ];

  const allMobileLinks: { page: AppPage; label: string }[] = [
    { page: 'home', label: t.nav.home },
    { page: 'detect', label: t.nav.detect },
    { page: 'dashboard', label: t.nav.dashboard },
    { page: 'library', label: t.nav.library },
    { page: 'doctor', label: t.nav.doctor },
    { page: 'history', label: t.nav.history },
    { page: 'about', label: t.nav.about },
    { page: 'settings', label: t.nav.settings },
  ];

  const handleNav = (page: AppPage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:text-slate-100 dark:hover:text-emerald-400"
        >
          <Sprout className="h-5 w-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <span>{t.brand}</span>
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {primaryLinks.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 ${
                  active
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-emerald-700 dark:bg-emerald-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu toggle on small screens) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav('detect')}
            className="whitespace-nowrap shrink-0 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            {t.nav.detect}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-600 lg:hidden dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="grid grid-cols-2 gap-2">
            {allMobileLinks.map((item) => {
              const active = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNav(item.page)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
