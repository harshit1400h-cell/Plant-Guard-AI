import { useState } from 'react';
import { Download, Globe, Moon, Sun, Trash2 } from 'lucide-react';
import type { Language, ScanRecord, ThemeMode, UserSettings } from '../types';
import { getTranslations } from '../i18n/translations';

interface SettingsPageProps {
  settings: UserSettings;
  scans: ScanRecord[];
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onClearAllData: () => void;
}

export function SettingsPage({
  settings,
  scans,
  onUpdateSettings,
  onClearAllData,
}: SettingsPageProps) {
  const t = getTranslations(settings.language);
  const [confirmReset, setConfirmReset] = useState(false);
  const [clearedNotice, setClearedNotice] = useState(false);

  const handleExportJson = () => {
    const dataStr = JSON.stringify(
      { exportedAt: new Date().toISOString(), scanCount: scans.length, scans },
      null,
      2,
    );
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plantguard-history-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleTheme = (theme: ThemeMode) => onUpdateSettings({ theme });
  const handleLang = (language: Language) => onUpdateSettings({ language });

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.settings.title}
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
          {t.settings.subtitle}
        </p>
      </div>

      {/* Appearance & Language */}
      <section className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.settings.appearanceTitle}
            </h2>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => handleTheme('light')}
              className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                settings.theme === 'light'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.settings.lightMode}</span>
            </button>
            <button
              type="button"
              onClick={() => handleTheme('dark')}
              className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                settings.theme === 'dark'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.settings.darkMode}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.settings.languageTitle}
            </h2>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => handleLang('en')}
              className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                settings.language === 'en'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.settings.english}</span>
            </button>
            <button
              type="button"
              onClick={() => handleLang('hi')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                settings.language === 'hi'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {t.settings.hindi}
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.settings.audioTitle}
            </h2>
            <p className="mt-1 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {settings.speechRate.toFixed(1)}x
            </p>
          </div>
          <input
            type="range"
            min={0.7}
            max={1.4}
            step={0.1}
            value={settings.speechRate}
            onChange={(e) => onUpdateSettings({ speechRate: Number(e.target.value) })}
            aria-label={t.settings.audioTitle}
            className="w-48 accent-emerald-700"
          />
        </div>
      </section>

      {/* Storage & Privacy Controls */}
      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.settings.storageTitle}
          </h2>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {t.settings.storageUsed}: {scans.length}
          </span>
        </div>

        <div className="space-y-4">
          <label className="flex cursor-pointer items-center justify-between gap-4 text-sm text-slate-700 dark:text-slate-300">
            <span>{t.settings.autoCompressLabel}</span>
            <input
              type="checkbox"
              checked={settings.autoCompressImages}
              onChange={(e) => onUpdateSettings({ autoCompressImages: e.target.checked })}
              className="h-4 w-4 rounded accent-emerald-700"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-4 text-sm text-slate-700 dark:text-slate-300">
            <span>{t.settings.saveLocallyLabel}</span>
            <input
              type="checkbox"
              checked={settings.saveScansLocally}
              onChange={(e) => onUpdateSettings({ saveScansLocally: e.target.checked })}
              className="h-4 w-4 rounded accent-emerald-700"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          <button
            type="button"
            disabled={scans.length === 0}
            onClick={handleExportJson}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-600 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.settings.exportData}</span>
          </button>

          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearAllData();
                  setConfirmReset(false);
                  setClearedNotice(true);
                }}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                {t.history.confirmDelete}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
              >
                {t.history.cancel}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setClearedNotice(false);
                setConfirmReset(true);
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-rose-300 px-4 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400 dark:hover:bg-rose-950/40"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.settings.clearData}</span>
            </button>
          )}
        </div>

        {clearedNotice && (
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {t.settings.clearSuccess}
          </p>
        )}
      </section>

      {/* Architecture & Cloud Upgrade Readiness */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          {t.settings.architectureTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {t.settings.architectureBody}
        </p>
      </section>
    </div>
  );
}
