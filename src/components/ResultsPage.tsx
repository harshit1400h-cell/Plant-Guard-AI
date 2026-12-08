import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Camera,
  CheckCircle2,
  Download,
  HelpCircle,
  MessageSquare,
  Plus,
  Square,
  Volume2,
} from 'lucide-react';
import type { AppPage, FollowUpEntry, Language, ScanRecord } from '../types';
import { getTranslations } from '../i18n/translations';
import { downloadScanReportPdf } from '../utils/pdfReport';
import { prepareImageFromFile, validateImageFile } from '../utils/imageUtils';

interface ResultsPageProps {
  scan: ScanRecord | null;
  language: Language;
  speechRate: number;
  onNavigate: (page: AppPage) => void;
  onAddFollowUp: (scanId: string, entry: FollowUpEntry) => void;
}

export function ResultsPage({
  scan,
  language,
  speechRate,
  onNavigate,
  onAddFollowUp,
}: ResultsPageProps) {
  const t = getTranslations(language);
  const [speaking, setSpeaking] = useState(false);
  const [showFollowUpForm, setShowFollowUpForm] = useState(false);
  const [followUpImage, setFollowUpImage] = useState<string | null>(null);
  const [followUpNote, setFollowUpNote] = useState('');
  const [followUpStatus, setFollowUpStatus] = useState<FollowUpEntry['statusTag']>('Improving');
  const [followUpError, setFollowUpError] = useState<string | null>(null);
  const followUpInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [scan?.id]);

  if (!scan) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.results.emptyTitle}
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
          {t.results.emptyDesc}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('detect')}
            className="rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            {t.results.goToScan}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {t.results.openHistory}
          </button>
        </div>
      </div>
    );
  }

  const report = scan.report;

  const statusTone =
    report.healthStatus === 'Healthy'
      ? {
          icon: CheckCircle2,
          color: 'text-emerald-700 dark:text-emerald-400',
          label: t.statusLabels.Healthy,
        }
      : report.healthStatus === 'Possibly Diseased'
        ? {
            icon: AlertTriangle,
            color: 'text-amber-700 dark:text-amber-400',
            label: t.statusLabels['Possibly Diseased'],
          }
        : {
            icon: HelpCircle,
            color: 'text-slate-600 dark:text-slate-300',
            label: t.statusLabels.Uncertain,
          };

  const StatusIcon = statusTone.icon;

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const spokenText = [
      `${report.plantName}.`,
      `${t.results.healthStatus}: ${statusTone.label}.`,
      `${t.results.suspectedDisease}: ${report.suspectedDisease}.`,
      `${t.results.confidenceLevel}: ${t.confidenceLabels[report.confidenceLevel]}.`,
      `${t.results.severity}: ${t.severityLabels[report.severity]}.`,
      report.summary,
      report.symptoms.length > 0 ? `${t.results.symptoms}: ${report.symptoms.join('. ')}.` : '',
      report.organicManagement.length > 0
        ? `${t.results.organic}: ${report.organicManagement.join('. ')}.`
        : '',
      report.preventionTips.length > 0
        ? `${t.results.prevention}: ${report.preventionTips.join('. ')}.`
        : '',
    ]
      .filter(Boolean)
      .join(' ');

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = scan.language === 'hi' || language === 'hi' ? 'hi-IN' : 'en-US';
    utterance.rate = speechRate;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleFollowUpPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    setFollowUpError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const valid = validateImageFile(file);
    if (valid !== 'ok') {
      setFollowUpError(valid === 'invalid_format' ? t.detect.invalidFormat : t.detect.fileTooLarge);
      return;
    }
    try {
      const prepared = await prepareImageFromFile(file, true);
      setFollowUpImage(prepared.storageThumbnailUrl);
    } catch {
      setFollowUpError('Unable to process follow-up image.');
    }
    e.target.value = '';
  };

  const handleSaveFollowUp = () => {
    if (!followUpImage) {
      setFollowUpError('Please select a follow-up leaf photo first.');
      return;
    }
    const entry: FollowUpEntry = {
      id: `fu-${Date.now()}`,
      createdAt: new Date().toISOString(),
      imageDataUrl: followUpImage,
      note: followUpNote.trim() || 'Follow-up observation recorded.',
      statusTag: followUpStatus,
    };
    onAddFollowUp(scan.id, entry);
    setFollowUpImage(null);
    setFollowUpNote('');
    setShowFollowUpForm(false);
  };

  const detailSections: { title: string; items: string[] }[] = [
    { title: t.results.symptoms, items: report.symptoms },
    { title: t.results.possibleCauses, items: report.possibleCauses },
    { title: t.results.treatment, items: report.treatmentRecommendations },
    { title: t.results.organic, items: report.organicManagement },
    { title: t.results.prevention, items: report.preventionTips },
    { title: t.results.plantCare, items: report.plantCareRecommendations },
    { title: t.results.alternatives, items: report.alternativeDiagnoses },
    { title: t.results.moreInfo, items: report.additionalInformationNeeded },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('detect')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.results.backToDetect}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleSpeech}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {speaking ? (
              <>
                <Square className="h-4 w-4 text-rose-600" aria-hidden="true" />
                <span>{t.results.stopListening}</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                <span>{t.results.listenReport}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => downloadScanReportPdf(scan)}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <Download className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <span>{t.results.downloadPdf}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('doctor')}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>{t.results.askDoctor}</span>
          </button>
        </div>
      </div>

      {/* Preliminary Disclaimer Notice */}
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-5 py-3.5 text-sm text-emerald-950 dark:border-emerald-900/70 dark:bg-emerald-950/30 dark:text-emerald-200">
        {t.results.preliminaryNotice}
      </div>

      {/* Primary Summary Split */}
      <section className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-12 lg:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
            <img
              src={scan.imageDataUrl}
              alt={`${report.plantName} leaf scan`}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{new Date(scan.createdAt).toLocaleString()}</span>
          </div>
          {scan.plantNote && (
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              “{scan.plantNote}”
            </p>
          )}
        </div>

        <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
          <div>
            <div className={`inline-flex items-center gap-2 text-sm font-semibold ${statusTone.color}`}>
              <StatusIcon className="h-4 w-4" aria-hidden="true" />
              <span>{statusTone.label}</span>
            </div>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {report.plantName}
            </h1>
            <p className="mt-1 text-sm italic text-slate-500 dark:text-slate-400">
              {report.scientificName}
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {report.summary}
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-3 dark:border-slate-800">
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.results.suspectedDisease}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {report.suspectedDisease}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.results.confidenceLevel}
              </dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-white">
                {t.confidenceLabels[report.confidenceLevel]}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.results.severity}
              </dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-white">
                {t.severityLabels[report.severity]}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Detailed Diagnostic Sections */}
      <section className="grid gap-6 md:grid-cols-2">
        {detailSections
          .filter((sec) => sec.items && sec.items.length > 0)
          .map((sec) => (
            <div
              key={sec.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {sec.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {sec.items.map((item, idx) => (
                  <li key={`${sec.title}-${idx}`} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </section>

      {/* Before-and-After Plant Health Tracking */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {t.results.trackingTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.results.trackingSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowFollowUpForm((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.results.addFollowUp}</span>
          </button>
        </div>

        {showFollowUpForm && (
          <div className="mt-6 space-y-4 border-t border-slate-200 pt-6 dark:border-slate-800">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <input
                  ref={followUpInputRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handleFollowUpPhoto}
                  className="sr-only"
                />
                <button
                  type="button"
                  onClick={() => followUpInputRef.current?.click()}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-emerald-600 dark:border-slate-700 dark:text-slate-200"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <span>{followUpImage ? 'Change Photo' : t.detect.browseBtn}</span>
                </button>
                {followUpImage && (
                  <img
                    src={followUpImage}
                    alt="Follow-up leaf preview"
                    className="mt-3 h-28 w-40 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
                  />
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                  {(['Improving', 'Stable', 'Worsening'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setFollowUpStatus(status)}
                      className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        followUpStatus === status
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  value={followUpNote}
                  onChange={(e) => setFollowUpNote(e.target.value)}
                  placeholder={t.results.followUpNotePlaceholder}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            {followUpError && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {followUpError}
              </p>
            )}

            <button
              type="button"
              onClick={handleSaveFollowUp}
              className="rounded-lg bg-emerald-700 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              {t.results.saveFollowUp}
            </button>
          </div>
        )}

        {scan.followUps && scan.followUps.length > 0 ? (
          <div className="mt-6 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2 lg:grid-cols-3 dark:border-slate-800">
            {/* Baseline Before Card */}
            <div className="space-y-2">
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Baseline · {new Date(scan.createdAt).toLocaleDateString()}
              </p>
              <img
                src={scan.imageDataUrl}
                alt="Baseline leaf photo"
                className="aspect-[4/3] w-full rounded-xl border border-slate-200 object-cover dark:border-slate-800"
              />
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {report.suspectedDisease} ({report.severity})
              </p>
            </div>

            {scan.followUps.map((entry) => (
              <div key={entry.id} className="space-y-2">
                <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                  {entry.statusTag} · {new Date(entry.createdAt).toLocaleDateString()}
                </p>
                <img
                  src={entry.imageDataUrl}
                  alt={`Follow-up leaf photo (${entry.statusTag})`}
                  className="aspect-[4/3] w-full rounded-xl border border-slate-200 object-cover dark:border-slate-800"
                />
                <p className="text-xs text-slate-600 dark:text-slate-400">{entry.note}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-5 border-t border-slate-200 pt-5 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
            {t.results.noFollowUps}
          </p>
        )}
      </section>
    </div>
  );
}
