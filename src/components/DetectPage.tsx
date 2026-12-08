import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Loader2,
  RefreshCw,
  ScanLine,
  Upload,
  X,
} from 'lucide-react';
import type { AnalysisReport, Language, ScanRecord } from '../types';
import { getTranslations } from '../i18n/translations';
import {
  prepareImageFromDataUrl,
  prepareImageFromFile,
  validateImageFile,
  type PreparedImage,
} from '../utils/imageUtils';

interface DetectPageProps {
  language: Language;
  autoCompress: boolean;
  onScanComplete: (record: ScanRecord) => void;
}

export function DetectPage({ language, autoCompress, onScanComplete }: DetectPageProps) {
  const t = getTranslations(language);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [dragActive, setDragActive] = useState(false);
  const [prepared, setPrepared] = useState<PreparedImage | null>(null);
  const [plantNote, setPlantNote] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [rejectionReport, setRejectionReport] = useState<AnalysisReport | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleFile = async (file: File) => {
    setErrorMessage(null);
    setRejectionReport(null);

    const validation = validateImageFile(file);
    if (validation === 'invalid_format') {
      setErrorMessage(t.detect.invalidFormat);
      return;
    }
    if (validation === 'too_large') {
      setErrorMessage(t.detect.fileTooLarge);
      return;
    }

    try {
      stopCamera();
      const ready = await prepareImageFromFile(file, autoCompress);
      setPrepared(ready);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to process the selected image.',
      );
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void handleFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void handleFile(file);
    }
  };

  const startCamera = async () => {
    setErrorMessage(null);
    setRejectionReport(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMessage(t.detect.cameraError);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setPrepared(null);
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          void videoRef.current.play();
        }
      });
    } catch {
      setErrorMessage(t.detect.cameraError);
      stopCamera();
    }
  };

  const captureFromCamera = async () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const rawDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    stopCamera();

    try {
      const ready = await prepareImageFromDataUrl(rawDataUrl);
      setPrepared(ready);
    } catch {
      setErrorMessage('Could not capture photo from camera feed. Please try again.');
    }
  };

  const runAnalysis = async () => {
    if (!prepared || analyzing) return;
    setAnalyzing(true);
    setErrorMessage(null);
    setRejectionReport(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: prepared.analysisBase64,
          mimeType: prepared.mimeType,
          language,
          plantNote: plantNote.trim(),
        }),
      });

      const payload = (await response.json()) as {
        report?: AnalysisReport;
        error?: string;
      };

      if (!response.ok || !payload.report) {
        throw new Error(payload.error || 'Analysis failed. Please try again.');
      }

      const report = payload.report;

      if (!report.isValidPlantImage) {
        setRejectionReport(report);
        setAnalyzing(false);
        return;
      }

      const record: ScanRecord = {
        id:
          typeof crypto !== 'undefined' && 'randomUUID' in crypto
            ? crypto.randomUUID()
            : `scan-${Date.now()}`,
        createdAt: new Date().toISOString(),
        language,
        imageDataUrl: prepared.storageThumbnailUrl,
        plantNote: plantNote.trim() || undefined,
        report,
        followUps: [],
      };

      onScanComplete(record);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not reach the analysis service. Please check your connection and try again.',
      );
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.detect.title}
        </h1>
        <p className="mt-2.5 text-base text-slate-600 dark:text-slate-400">
          {t.detect.subtitle}
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Main Upload / Camera Stage */}
        <div className="space-y-6 lg:col-span-8">
          {/* Camera live feed */}
          {cameraActive && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 dark:border-slate-800">
              <div className="relative aspect-video w-full bg-black">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-xl border border-emerald-400/50"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 px-5 py-4">
                <button
                  type="button"
                  onClick={stopCamera}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>{t.detect.stopCameraBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={captureFromCamera}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <span>{t.detect.captureBtn}</span>
                </button>
              </div>
            </div>
          )}

          {/* Drag & Drop Zone (when no image & no camera) */}
          {!cameraActive && !prepared && (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-colors ${
                dragActive
                  ? 'border-emerald-600 bg-emerald-50/70 dark:border-emerald-400 dark:bg-emerald-950/30'
                  : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-400">
                <Upload className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                {t.detect.dropTitle}
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
                {t.detect.dropSubtitle}
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleInputChange}
                className="sr-only"
              />

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>{t.detect.browseBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => void startCamera()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <span>{t.detect.cameraBtn}</span>
                </button>
              </div>
            </div>
          )}

          {/* Image Preview before Analysis */}
          {prepared && !cameraActive && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-slate-950">
                <img
                  src={prepared.previewDataUrl}
                  alt="Selected plant leaf ready for analysis"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span className="font-mono tabular-nums">
                  {prepared.originalSizeKb} KB → {prepared.compressedSizeKb} KB (JPEG)
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={analyzing}
                    onClick={() => fileInputRef.current?.click()}
                    className="font-medium text-emerald-700 hover:underline disabled:opacity-50 dark:text-emerald-400"
                  >
                    {t.detect.browseBtn}
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    disabled={analyzing}
                    onClick={() => {
                      setPrepared(null);
                      setRejectionReport(null);
                      setErrorMessage(null);
                    }}
                    className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-rose-600 disabled:opacity-50 dark:text-slate-300 dark:hover:text-rose-400"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.detect.retakeBtn}</span>
                  </button>
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleInputChange}
                className="sr-only"
              />
            </div>
          )}

          {/* Optional Grower Note & Analyze CTA */}
          {prepared && !analyzing && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <label
                  htmlFor="plant-note-input"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  {t.detect.noteLabel}
                </label>
                <textarea
                  id="plant-note-input"
                  rows={2}
                  maxLength={400}
                  value={plantNote}
                  onChange={(e) => setPlantNote(e.target.value)}
                  placeholder={t.detect.notePlaceholder}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <button
                type="button"
                onClick={() => void runAnalysis()}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:w-auto dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <ScanLine className="h-4 w-4" aria-hidden="true" />
                <span>{t.detect.analyzeBtn}</span>
              </button>
            </div>
          )}

          {/* Skeleton Loading State during AI Analysis */}
          {analyzing && (
            <div
              role="status"
              aria-live="polite"
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                <Loader2 className="h-5 w-5 animate-spin text-emerald-700 dark:text-emerald-400" />
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.detect.analyzingTitle}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.detect.analyzingSub}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    className="h-20 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800"
                  />
                ))}
              </div>
              <div className="space-y-2.5">
                <div className="h-4 w-3/4 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
                <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
              </div>
            </div>
          )}

          {/* Rejected / Unrelated / Blurry Image Response */}
          {rejectionReport && !analyzing && (
            <div
              role="alert"
              className="rounded-2xl border border-amber-300 bg-amber-50/80 p-6 dark:border-amber-800 dark:bg-amber-950/30"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
                <div className="space-y-3">
                  <h3 className="text-base font-semibold text-amber-950 dark:text-amber-200">
                    {t.detect.rejectedTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-amber-900 dark:text-amber-200/90">
                    {rejectionReport.rejectionReason ||
                      'The uploaded image does not clearly show a plant leaf or is too blurry for visual inspection.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPrepared(null);
                      setRejectionReport(null);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-amber-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-900 dark:bg-amber-600 dark:hover:bg-amber-500"
                  >
                    <span>{t.detect.tryAnotherPhoto}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Error Alert */}
          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-rose-300 bg-rose-50 px-5 py-4 text-sm text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              <p>{errorMessage}</p>
            </div>
          )}
        </div>

        {/* Right Column: Photo Guidance & Privacy */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.detect.tipsHeading}
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-600 dark:text-slate-300">
              {t.detect.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-slate-200 pt-5 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {t.detect.cameraPermissionInfo}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-emerald-50/50 p-6 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-emerald-950/20 dark:text-slate-300">
            {t.home.disclaimerBanner}
          </div>
        </aside>
      </div>
    </div>
  );
}
