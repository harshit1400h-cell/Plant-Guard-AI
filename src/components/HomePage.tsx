import { ArrowRight, BookOpen, Camera, FileText, ShieldCheck, Stethoscope } from 'lucide-react';
import type { AppPage, Language } from '../types';
import { DISEASE_LIBRARY, EDUCATIONAL_TIPS, HERO_IMAGE_PATH } from '../data/diseases';
import { getTranslations } from '../i18n/translations';
import { BotanicalVisual } from './BotanicalVisual';

interface HomePageProps {
  language: Language;
  totalScans: number;
  onNavigate: (page: AppPage) => void;
  onSelectDisease: (diseaseId: string) => void;
}

export function HomePage({ language, totalScans, onNavigate, onSelectDisease }: HomePageProps) {
  const t = getTranslations(language);
  const tips = EDUCATIONAL_TIPS[language];
  const featuredDiseases = DISEASE_LIBRARY.filter((d) => Boolean(d.imageUrl)).slice(0, 4);

  return (
    <div className="space-y-20 pb-8">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
              {t.hero.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] dark:text-white">
              {t.hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('detect')}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.scanCta}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('library')}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.exploreCta}</span>
              </button>
            </div>

            <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
              {t.hero.trustNote}
              {totalScans > 0 && (
                <>
                  {' · '}
                  <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                    {totalScans} {language === 'hi' ? 'सहेजे गए स्कैन' : 'saved scans'}
                  </span>
                </>
              )}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-slate-200 bg-emerald-950 dark:border-slate-800">
              <img
                src={HERO_IMAGE_PATH}
                alt="Sunlit botanical greenhouse with healthy emerald tomato and pepper foliage"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-sm font-medium text-white">
                  {language === 'hi'
                    ? 'टमाटर, धान, गेहूं, आलू, आम, सेब, अंगूर, मक्का, कपास और मिर्च के लिए त्वरित जांच'
                    : 'Visual screening for tomato, rice, wheat, potato, mango, apple, grapes, maize, cotton, chilli & garden plants'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Workflow Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-t border-slate-200 pt-14 dark:border-slate-800">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.home.howTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              {t.home.howSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {t.home.steps.map((step, index) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {step.num}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {index === 0 && (
                    <button
                      type="button"
                      onClick={() => onNavigate('detect')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      <span>{t.hero.scanCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                  {index === 1 && (
                    <button
                      type="button"
                      onClick={() => onNavigate('dashboard')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      <span>{t.nav.dashboard}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                  {index === 2 && (
                    <button
                      type="button"
                      onClick={() => onNavigate('doctor')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      <span>{t.nav.doctor}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Disease Library Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-t border-slate-200 pt-14 sm:flex-row sm:items-end dark:border-slate-800">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.home.libraryPreviewTitle}
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              {t.home.libraryPreviewSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            <span>{t.home.viewAllDiseases}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDiseases.map((disease) => (
            <button
              key={disease.id}
              type="button"
              onClick={() => {
                onSelectDisease(disease.id);
                onNavigate('library');
              }}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors hover:border-emerald-500 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
            >
              <BotanicalVisual entry={disease} />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'hi' ? disease.cropHi : disease.crop} · {disease.pathogenType}
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                  {language === 'hi' ? disease.nameHi : disease.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                  {language === 'hi' ? disease.summaryHi : disease.summary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Educational Tips + Quick Feature Links */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-t border-slate-200 pt-14 lg:grid-cols-12 dark:border-slate-800">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {t.home.tipsTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              {t.home.tipsSubtitle}
            </p>

            <div className="mt-8 space-y-4">
              <button
                type="button"
                onClick={() => onNavigate('doctor')}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-3.5">
                  <Stethoscope className="h-5 w-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {t.doctor.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {language === 'hi'
                        ? 'हिंदी और अंग्रेजी में पौधा स्वास्थ्य सलाह'
                        : 'Bilingual plant care Q&A linked to your scans'}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('history')}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-3.5">
                  <FileText className="h-5 w-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {t.history.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {language === 'hi'
                        ? 'ऑफ़लाइन रिपोर्ट संग्रह और PDF डाउनलोड'
                        : 'Offline report archive, follow-ups & PDF export'}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-3.5">
                  <ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {t.about.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {language === 'hi'
                        ? 'हमारी वैज्ञानिक जिम्मेदारी और सीमाएं जानें'
                        : 'Scientific rigor, safety standards & limitations'}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {tips.map((tip, idx) => (
              <div
                key={tip.title}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-white">
                  {tip.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {tip.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
