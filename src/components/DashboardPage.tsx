import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, Camera } from 'lucide-react';
import type { AppPage, Language, ScanRecord, ThemeMode } from '../types';
import { getTranslations } from '../i18n/translations';

interface DashboardPageProps {
  scans: ScanRecord[];
  language: Language;
  theme: ThemeMode;
  onNavigate: (page: AppPage) => void;
  onOpenScan: (scan: ScanRecord) => void;
}

const PIE_COLORS = {
  Healthy: '#059669',
  'Possibly Diseased': '#d97706',
  Uncertain: '#64748b',
};

export function DashboardPage({
  scans,
  language,
  theme,
  onNavigate,
  onOpenScan,
}: DashboardPageProps) {
  const t = getTranslations(language);

  const stats = useMemo(() => {
    const total = scans.length;
    const healthy = scans.filter((s) => s.report.healthStatus === 'Healthy').length;
    const diseased = scans.filter((s) => s.report.healthStatus === 'Possibly Diseased').length;
    const uncertain = scans.filter((s) => s.report.healthStatus === 'Uncertain').length;

    const diseaseCounts = new Map<string, number>();
    for (const scan of scans) {
      if (scan.report.healthStatus === 'Possibly Diseased') {
        const label = scan.report.suspectedDisease || 'Unspecified';
        diseaseCounts.set(label, (diseaseCounts.get(label) || 0) + 1);
      }
    }

    const diseaseChart = Array.from(diseaseCounts.entries())
      .map(([name, count]) => ({
        name: name.length > 22 ? `${name.slice(0, 21)}…` : name,
        fullName: name,
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const statusPie = [
      { name: t.statusLabels.Healthy, key: 'Healthy' as const, value: healthy },
      {
        name: t.statusLabels['Possibly Diseased'],
        key: 'Possibly Diseased' as const,
        value: diseased,
      },
      { name: t.statusLabels.Uncertain, key: 'Uncertain' as const, value: uncertain },
    ].filter((item) => item.value > 0);

    return { total, healthy, diseased, uncertain, diseaseChart, statusPie };
  }, [scans, t.statusLabels]);

  const isDark = theme === 'dark';
  const gridStroke = isDark ? '#1e293b' : '#e2e8f0';
  const axisStroke = isDark ? '#94a3b8' : '#64748b';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0f172a' : '#ffffff',
    borderColor: isDark ? '#334155' : '#e2e8f0',
    color: isDark ? '#f8fafc' : '#0f172a',
    borderRadius: '8px',
    fontSize: '12px',
  };

  if (scans.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.dashboard.emptyTitle}
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-base text-slate-600 dark:text-slate-400">
            {t.dashboard.emptyDesc}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('detect')}
            className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
            <span>{t.dashboard.startFirstScan}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.dashboard.title}
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            {t.dashboard.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('detect')}
          className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          <Camera className="h-4 w-4" aria-hidden="true" />
          <span>{t.nav.detect}</span>
        </button>
      </div>

      {/* KPI Metrics Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.dashboard.totalScanned}
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
            {stats.total}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.dashboard.healthyPlants}
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
            {stats.healthy}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.dashboard.diseasedPlants}
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-amber-700 dark:text-amber-400">
            {stats.diseased}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.dashboard.uncertainPlants}
          </p>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-slate-700 dark:text-slate-300">
            {stats.uncertain}
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.dashboard.diseaseDistribution}
          </h2>
          {stats.diseaseChart.length > 0 ? (
            <div className="mt-6 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={stats.diseaseChart}
                  margin={{ top: 8, right: 16, left: -12, bottom: 24 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke={axisStroke}
                    fontSize={12}
                    angle={-15}
                    textAnchor="end"
                    height={52}
                  />
                  <YAxis allowDecimals={false} stroke={axisStroke} fontSize={12} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="count" fill="#059669" radius={[6, 6, 0, 0]} maxBarSize={44} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="mt-6 flex h-56 items-center justify-center text-sm text-slate-500 dark:text-slate-400">
              {t.dashboard.noDiseaseData}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.dashboard.healthBreakdown}
          </h2>
          <div className="mt-4 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.statusPie}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={88}
                  paddingAngle={3}
                >
                  {stats.statusPie.map((entry) => (
                    <Cell key={entry.key} fill={PIE_COLORS[entry.key]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex flex-wrap justify-center gap-5 text-xs text-slate-600 dark:text-slate-300">
            {stats.statusPie.map((item) => (
              <div key={item.key} className="flex items-center gap-2 font-mono tabular-nums">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-xs"
                  style={{ backgroundColor: PIE_COLORS[item.key] }}
                />
                <span>
                  {item.name}: {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Scans Table */}
      <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {t.dashboard.recentScans}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400"
          >
            <span>{t.dashboard.viewAll}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="px-6 py-3 font-medium">{t.dashboard.plantCol}</th>
                <th className="px-6 py-3 font-medium">{t.dashboard.statusCol}</th>
                <th className="px-6 py-3 font-medium">{t.dashboard.conditionCol}</th>
                <th className="px-6 py-3 font-medium">{t.dashboard.severityCol}</th>
                <th className="px-6 py-3 text-right font-medium">{t.dashboard.scanDate}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {scans.slice(0, 6).map((scan) => (
                <tr
                  key={scan.id}
                  onClick={() => onOpenScan(scan)}
                  className="cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={scan.imageDataUrl}
                        alt={scan.report.plantName}
                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                      />
                      <span className="font-medium text-slate-900 dark:text-white">
                        {scan.report.plantName}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5">
                    <span
                      className={`font-medium ${
                        scan.report.healthStatus === 'Healthy'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : scan.report.healthStatus === 'Possibly Diseased'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {t.statusLabels[scan.report.healthStatus]}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-slate-700 dark:text-slate-300">
                    {scan.report.suspectedDisease}
                  </td>
                  <td className="px-6 py-3.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                    {t.severityLabels[scan.report.severity]}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {new Date(scan.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
