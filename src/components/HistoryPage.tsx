import { useMemo, useState } from 'react';
import { Camera, Download, ExternalLink, Search, Trash2 } from 'lucide-react';
import type { AppPage, HealthStatus, Language, ScanRecord } from '../types';
import { getTranslations } from '../i18n/translations';
import { downloadScanReportPdf } from '../utils/pdfReport';

interface HistoryPageProps {
  scans: ScanRecord[];
  language: Language;
  onNavigate: (page: AppPage) => void;
  onOpenScan: (scan: ScanRecord) => void;
  onDeleteScan: (scanId: string) => void;
  onClearAll: () => void;
}

export function HistoryPage({
  scans,
  language,
  onNavigate,
  onOpenScan,
  onDeleteScan,
  onClearAll,
}: HistoryPageProps) {
  const t = getTranslations(language);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | HealthStatus>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scans.filter((scan) => {
      if (statusFilter !== 'All' && scan.report.healthStatus !== statusFilter) {
        return false;
      }
      if (!q) return true;
      const hay = [
        scan.report.plantName,
        scan.report.scientificName,
        scan.report.suspectedDisease,
        scan.plantNote || '',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [scans, search, statusFilter]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.history.title}
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            {t.history.subtitle}
          </p>
        </div>

        {scans.length > 0 && (
          <div className="flex items-center gap-2">
            {confirmClearAll ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClearAll(false);
                  }}
                  className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  {t.history.confirmDelete}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
                >
                  {t.history.cancel}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-rose-400 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.history.clearAll}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {scans.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {t.history.emptyTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {t.history.emptyDesc}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('detect')}
            className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
            <span>{t.hero.scanCta}</span>
          </button>
        </div>
      ) : (
        <>
          {/* Search + Status Filter */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.history.searchPlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
              {(['All', 'Healthy', 'Possibly Diseased', 'Uncertain'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    statusFilter === status
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {status === 'All' ? t.history.allStatuses : t.statusLabels[status]}
                </button>
              ))}
            </div>
          </div>

          {/* Scan Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((scan) => (
              <article
                key={scan.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
                  <img
                    src={scan.imageDataUrl}
                    alt={`${scan.report.plantName} scanned leaf`}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`font-semibold ${
                          scan.report.healthStatus === 'Healthy'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : scan.report.healthStatus === 'Possibly Diseased'
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {t.statusLabels[scan.report.healthStatus]}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {new Date(scan.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                      {scan.report.plantName}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {scan.report.suspectedDisease}
                    </p>
                    <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {t.results.confidenceLevel}: {t.confidenceLabels[scan.report.confidenceLevel]} ·{' '}
                      {t.results.severity}: {t.severityLabels[scan.report.severity]}
                      {scan.followUps && scan.followUps.length > 0 && (
                        <>
                          {' · '}
                          {scan.followUps.length} {t.history.followUpCount}
                        </>
                      )}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => onOpenScan(scan)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>{t.history.viewReport}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => downloadScanReportPdf(scan)}
                        title={t.results.downloadPdf}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-600 dark:border-slate-700 dark:text-slate-300"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.history.downloadPdf}</span>
                      </button>

                      {confirmDeleteId === scan.id ? (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteScan(scan.id);
                            setConfirmDeleteId(null);
                          }}
                          className="rounded-md bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                        >
                          {t.history.confirmDelete}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(scan.id)}
                          aria-label={t.history.deleteScan}
                          className="inline-flex items-center justify-center rounded-md border border-slate-200 p-1.5 text-slate-500 hover:border-rose-400 hover:text-rose-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">{t.history.offlineNote}</p>
        </>
      )}
    </div>
  );
}
