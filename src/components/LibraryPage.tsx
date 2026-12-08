import { useMemo, useState } from 'react';
import { MessageSquare, Search, X } from 'lucide-react';
import type { DiseaseEntry, Language } from '../types';
import { DISEASE_LIBRARY } from '../data/diseases';
import { getTranslations } from '../i18n/translations';
import { BotanicalVisual } from './BotanicalVisual';

interface LibraryPageProps {
  language: Language;
  initialDiseaseId: string | null;
  onClearInitialDisease: () => void;
  onAskDoctorAboutDisease: (prompt: string) => void;
}

export function LibraryPage({
  language,
  initialDiseaseId,
  onClearInitialDisease,
  onAskDoctorAboutDisease,
}: LibraryPageProps) {
  const t = getTranslations(language);
  const [search, setSearch] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<string>('All');
  const [activeDiseaseId, setActiveDiseaseId] = useState<string | null>(initialDiseaseId);

  const crops = useMemo(
    () => Array.from(new Set(DISEASE_LIBRARY.map((d) => d.crop))),
    [],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DISEASE_LIBRARY.filter((d) => {
      if (selectedCrop !== 'All' && d.crop !== selectedCrop) return false;
      if (!q) return true;
      const hay = [
        d.crop,
        d.cropHi,
        d.name,
        d.nameHi,
        d.scientificPathogen,
        d.pathogenType,
        d.summary,
        d.summaryHi,
        ...d.symptoms,
        ...d.symptomsHi,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [search, selectedCrop]);

  const activeDisease: DiseaseEntry | null =
    DISEASE_LIBRARY.find((d) => d.id === activeDiseaseId) || null;

  const handleCloseDetail = () => {
    setActiveDiseaseId(null);
    onClearInitialDisease();
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.library.title}
        </h1>
        <p className="mt-2.5 text-base text-slate-600 dark:text-slate-400">
          {t.library.subtitle}
        </p>
      </div>

      {/* Search + Crop Filter Bar */}
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.library.searchPlaceholder}
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter by crop"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCrop === 'All'}
            onClick={() => setSelectedCrop('All')}
            className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              selectedCrop === 'All'
                ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {t.library.allCrops}
          </button>
          {crops.map((crop) => {
            const match = DISEASE_LIBRARY.find((d) => d.crop === crop);
            const label = language === 'hi' && match ? match.cropHi : crop;
            return (
              <button
                key={crop}
                type="button"
                role="tab"
                aria-selected={selectedCrop === crop}
                onClick={() => setSelectedCrop(crop)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedCrop === crop
                    ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Disease Detail Panel */}
      {activeDisease && (
        <section className="overflow-hidden rounded-2xl border border-emerald-200 bg-white dark:border-emerald-900/70 dark:bg-slate-900">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-4">
              <BotanicalVisual entry={activeDisease} className="h-full min-h-[240px] w-full" />
            </div>

            <div className="p-6 lg:col-span-8 lg:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {language === 'hi' ? activeDisease.cropHi : activeDisease.crop} ·{' '}
                    {activeDisease.pathogenType} · Risk: {activeDisease.severityRisk}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                    {language === 'hi' ? activeDisease.nameHi : activeDisease.name}
                  </h2>
                  <p className="mt-0.5 text-sm italic text-slate-500 dark:text-slate-400">
                    {activeDisease.scientificPathogen}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCloseDetail}
                  aria-label="Close disease details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {language === 'hi' ? activeDisease.summaryHi : activeDisease.summary}
              </p>

              <div className="mt-6 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.library.symptoms}
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {(language === 'hi' ? activeDisease.symptomsHi : activeDisease.symptoms).map(
                      (s) => (
                        <li key={s}>• {s}</li>
                      ),
                    )}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.library.causes}
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {(language === 'hi' ? activeDisease.causesHi : activeDisease.causes).map(
                      (c) => (
                        <li key={c}>• {c}</li>
                      ),
                    )}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.library.prevention}
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {(language === 'hi'
                      ? activeDisease.preventionHi
                      : activeDisease.prevention
                    ).map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.library.organic}
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {(language === 'hi'
                      ? activeDisease.organicCareHi
                      : activeDisease.organicCare
                    ).map((o) => (
                      <li key={o}>• {o}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() =>
                    onAskDoctorAboutDisease(
                      language === 'hi'
                        ? `${activeDisease.cropHi} में ${activeDisease.nameHi} की पहचान और जैविक रोकथाम के शुरुआती कदम बताएं।`
                        : `What are the first practical organic and preventive steps if I suspect ${activeDisease.name} on my ${activeDisease.crop} plants?`,
                    )
                  }
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>{t.library.askDoctorAbout}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Disease Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((disease) => {
            const selected = disease.id === activeDiseaseId;
            return (
              <button
                key={disease.id}
                type="button"
                onClick={() => {
                  setActiveDiseaseId(disease.id);
                  window.scrollTo({ top: 140, behavior: 'smooth' });
                }}
                className={`group flex flex-col overflow-hidden rounded-xl border bg-white text-left transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 dark:bg-slate-900 ${
                  selected
                    ? 'border-emerald-600 dark:border-emerald-400'
                    : 'border-slate-200 hover:border-emerald-500 dark:border-slate-800 dark:hover:border-emerald-500'
                }`}
              >
                <BotanicalVisual entry={disease} />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {language === 'hi' ? disease.cropHi : disease.crop} · {disease.pathogenType}
                  </p>
                  <h2 className="mt-1.5 text-lg font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    {language === 'hi' ? disease.nameHi : disease.name}
                  </h2>
                  <p className="mt-1 text-xs italic text-slate-500 dark:text-slate-400">
                    {disease.scientificPathogen}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {language === 'hi' ? disease.summaryHi : disease.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          {t.library.noResults}
        </div>
      )}
    </div>
  );
}
