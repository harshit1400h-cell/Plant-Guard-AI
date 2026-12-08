import { Camera } from 'lucide-react';
import type { AppPage, Language } from '../types';
import { ABOUT_LAB_IMAGE_PATH } from '../data/diseases';
import { getTranslations } from '../i18n/translations';

interface AboutPageProps {
  language: Language;
  onNavigate: (page: AppPage) => void;
}

export function AboutPage({ language, onNavigate }: AboutPageProps) {
  const t = getTranslations(language);

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {t.about.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.about.subtitle}
          </p>

          <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {t.about.missionTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.about.missionBody}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
            <img
              src={ABOUT_LAB_IMAGE_PATH}
              alt="Botanical leaf specimens and magnifying loupe on a modern plant pathology table"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 pt-12 dark:border-slate-800">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.about.principlesTitle}
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {t.about.principles.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                0{idx + 1}.
              </span>
              <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {t.about.limitationsTitle}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.about.limitationsBody}
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => onNavigate('detect')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
            <span>{t.hero.scanCta}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
