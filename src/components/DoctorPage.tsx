import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Loader2, Send, Stethoscope, Trash2, X } from 'lucide-react';
import type { ChatMessage, Language, ScanRecord } from '../types';
import { getTranslations } from '../i18n/translations';

interface DoctorPageProps {
  language: Language;
  messages: ChatMessage[];
  activeScan: ScanRecord | null;
  scans: ScanRecord[];
  draftPrompt: string | null;
  onConsumeDraft: () => void;
  onSelectContextScan: (scan: ScanRecord | null) => void;
  onUpdateMessages: (next: ChatMessage[]) => void;
  onClearChat: () => void;
}

export function DoctorPage({
  language,
  messages,
  activeScan,
  scans,
  draftPrompt,
  onConsumeDraft,
  onSelectContextScan,
  onUpdateMessages,
  onClearChat,
}: DoctorPageProps) {
  const t = getTranslations(language);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (draftPrompt) {
      setInput(draftPrompt);
      onConsumeDraft();
    }
  }, [draftPrompt, onConsumeDraft]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMsg];
    onUpdateMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
          activeReport: activeScan
            ? {
                plantName: activeScan.report.plantName,
                healthStatus: activeScan.report.healthStatus,
                suspectedDisease: activeScan.report.suspectedDisease,
                confidenceLevel: activeScan.report.confidenceLevel,
                severity: activeScan.report.severity,
                symptoms: activeScan.report.symptoms,
              }
            : null,
        }),
      });

      const payload = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !payload.reply) {
        throw new Error(payload.error || 'Could not get a response from AI Plant Doctor.');
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: payload.reply,
        timestamp: new Date().toISOString(),
      };
      onUpdateMessages([...nextMessages, assistantMsg]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to reach AI Plant Doctor right now.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.doctor.title}
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            {t.doctor.subtitle}
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={onClearChat}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-rose-400 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.doctor.clearChat}</span>
          </button>
        )}
      </div>

      {/* Linked Report Context Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900">
        {activeScan ? (
          <div className="flex items-center gap-3">
            <img
              src={activeScan.imageDataUrl}
              alt={activeScan.report.plantName}
              className="h-10 w-10 rounded-lg object-cover"
            />
            <div>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {t.doctor.contextAttached}
              </p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {activeScan.report.plantName} · {activeScan.report.suspectedDisease}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.doctor.noContext}</p>
        )}

        <div className="flex items-center gap-2">
          {scans.length > 0 && (
            <select
              aria-label="Link a saved scan report"
              value={activeScan?.id || ''}
              onChange={(e) => {
                const chosen = scans.find((s) => s.id === e.target.value) || null;
                onSelectContextScan(chosen);
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="">
                {language === 'hi' ? 'कोई रिपोर्ट चयनित नहीं' : 'No report linked'}
              </option>
              {scans.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.report.plantName} — {s.report.suspectedDisease} (
                  {new Date(s.createdAt).toLocaleDateString()})
                </option>
              ))}
            </select>
          )}
          {activeScan && (
            <button
              type="button"
              onClick={() => onSelectContextScan(null)}
              aria-label={t.doctor.clearContext}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Chat Viewport */}
      <div className="mt-5 flex h-[540px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                <Stethoscope className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                {t.doctor.title}
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
                {t.doctor.disclaimer}
              </p>

              <div className="mt-6 grid w-full max-w-2xl gap-2.5 sm:grid-cols-2">
                {t.doctor.starterPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-emerald-500"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                      : 'border border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
                <span>
                  {language === 'hi' ? 'प्लांट डॉक्टर उत्तर तैयार कर रहा है...' : 'Plant Doctor is thinking...'}
                </span>
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-t border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.doctor.inputPlaceholder}
            disabled={loading}
            className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{t.doctor.send}</span>
          </button>
        </form>
      </div>

      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{t.doctor.disclaimer}</p>
    </div>
  );
}
