import { Globe, Moon, Sprout, Sun } from 'lucide-react';
import type { AppPage, Language, ThemeMode } from '../types';
import { getTranslations } from '../i18n/translations';

interface FooterProps {
  language: Language;
  theme: ThemeMode;
  onNavigate: (page: AppPage) => void;
  onToggleLanguage: (lang: Language) => void;
  onToggleTheme: (theme: ThemeMode) => void;
}

export function Footer({
  language,
  theme,
  onNavigate,
  onToggleLanguage,
  onToggleTheme,
}: FooterProps) {
  const t = getTranslations(language);

  const navItems: { page: AppPage; label: string }[] = [
    { page: 'home', label: t.nav.home },
    { page: 'detect', label: t.nav.detect },
    { page: 'dashboard', label: t.nav.dashboard },
    { page: 'library', label: t.nav.library },
    { page: 'doctor', label: t.nav.doctor },
    { page: 'history', label: t.nav.history },
    { page: 'about', label: t.nav.about },
    { page: 'settings', label: t.nav.settings },
  ];

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-100"
            >
              <Sprout className="h-5 w-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <span>{t.brand}</span>
            </button>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.home.disclaimerBanner}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
            {navItems.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="whitespace-nowrap transition-colors hover:text-emerald-700 dark:hover:text-emerald-400"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} PlantGuard AI · Preliminary Plant Health Screening Assistant
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  language === 'en'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('hi')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  language === 'hi'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleTheme(theme === 'dark' ? 'light' : 'dark')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.settings.lightMode}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.settings.darkMode}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
