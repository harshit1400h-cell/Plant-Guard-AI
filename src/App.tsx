/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type {
  AppPage,
  ChatMessage,
  FollowUpEntry,
  Language,
  ScanRecord,
  ThemeMode,
  UserSettings,
} from './types';
import {
  addFollowUpToScan,
  addScanRecord,
  clearAllScans,
  clearChatMessages,
  deleteScanRecord,
  loadChatMessages,
  loadScans,
  loadSettings,
  saveChatMessages,
  saveSettings,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { DetectPage } from './components/DetectPage';
import { ResultsPage } from './components/ResultsPage';
import { DashboardPage } from './components/DashboardPage';
import { LibraryPage } from './components/LibraryPage';
import { DoctorPage } from './components/DoctorPage';
import { HistoryPage } from './components/HistoryPage';
import { AboutPage } from './components/AboutPage';
import { SettingsPage } from './components/SettingsPage';

export default function App() {
  const [page, setPage] = useState<AppPage>('home');
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());
  const [scans, setScans] = useState<ScanRecord[]>(() => loadScans());
  const [activeScanId, setActiveScanId] = useState<string | null>(() => {
    const initial = loadScans();
    return initial.length > 0 ? initial[0].id : null;
  });
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => loadChatMessages());
  const [libraryDiseaseId, setLibraryDiseaseId] = useState<string | null>(null);
  const [doctorDraftPrompt, setDoctorDraftPrompt] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = settings.language;
    saveSettings(settings);
  }, [settings]);

  const activeScan = scans.find((s) => s.id === activeScanId) || null;

  const navigate = (nextPage: AppPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateSettings = (patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleScanComplete = (record: ScanRecord) => {
    if (settings.saveScansLocally) {
      const updated = addScanRecord(record);
      setScans(updated);
    } else {
      setScans((prev) => [record, ...prev]);
    }
    setActiveScanId(record.id);
    navigate('results');
  };

  const handleOpenScan = (scan: ScanRecord) => {
    setActiveScanId(scan.id);
    navigate('results');
  };

  const handleDeleteScan = (scanId: string) => {
    const updated = deleteScanRecord(scanId);
    setScans(updated);
    if (activeScanId === scanId) {
      setActiveScanId(updated[0]?.id ?? null);
    }
  };

  const handleClearAllScans = () => {
    clearAllScans();
    setScans([]);
    setActiveScanId(null);
  };

  const handleAddFollowUp = (scanId: string, entry: FollowUpEntry) => {
    const updated = addFollowUpToScan(scanId, entry);
    setScans(updated);
  };

  const handleUpdateChat = (next: ChatMessage[]) => {
    setChatMessages(next);
    saveChatMessages(next);
  };

  const handleClearChat = () => {
    clearChatMessages();
    setChatMessages([]);
  };

  const handleClearAllData = () => {
    handleClearAllScans();
    handleClearChat();
  };

  const handleAskDoctorAboutDisease = (prompt: string) => {
    setDoctorDraftPrompt(prompt);
    navigate('doctor');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar currentPage={page} language={settings.language} onNavigate={navigate} />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            language={settings.language}
            totalScans={scans.length}
            onNavigate={navigate}
            onSelectDisease={(diseaseId) => setLibraryDiseaseId(diseaseId)}
          />
        )}

        {page === 'detect' && (
          <DetectPage
            language={settings.language}
            autoCompress={settings.autoCompressImages}
            onScanComplete={handleScanComplete}
          />
        )}

        {page === 'results' && (
          <ResultsPage
            scan={activeScan}
            language={settings.language}
            speechRate={settings.speechRate}
            onNavigate={navigate}
            onAddFollowUp={handleAddFollowUp}
          />
        )}

        {page === 'dashboard' && (
          <DashboardPage
            scans={scans}
            language={settings.language}
            theme={settings.theme}
            onNavigate={navigate}
            onOpenScan={handleOpenScan}
          />
        )}

        {page === 'library' && (
          <LibraryPage
            language={settings.language}
            initialDiseaseId={libraryDiseaseId}
            onClearInitialDisease={() => setLibraryDiseaseId(null)}
            onAskDoctorAboutDisease={handleAskDoctorAboutDisease}
          />
        )}

        {page === 'doctor' && (
          <DoctorPage
            language={settings.language}
            messages={chatMessages}
            activeScan={activeScan}
            scans={scans}
            draftPrompt={doctorDraftPrompt}
            onConsumeDraft={() => setDoctorDraftPrompt(null)}
            onSelectContextScan={(scan) => setActiveScanId(scan?.id ?? null)}
            onUpdateMessages={handleUpdateChat}
            onClearChat={handleClearChat}
          />
        )}

        {page === 'history' && (
          <HistoryPage
            scans={scans}
            language={settings.language}
            onNavigate={navigate}
            onOpenScan={handleOpenScan}
            onDeleteScan={handleDeleteScan}
            onClearAll={handleClearAllScans}
          />
        )}

        {page === 'about' && (
          <AboutPage language={settings.language} onNavigate={navigate} />
        )}

        {page === 'settings' && (
          <SettingsPage
            settings={settings}
            scans={scans}
            onUpdateSettings={handleUpdateSettings}
            onClearAllData={handleClearAllData}
          />
        )}
      </main>

      <Footer
        language={settings.language}
        theme={settings.theme}
        onNavigate={navigate}
        onToggleLanguage={(language: Language) => handleUpdateSettings({ language })}
        onToggleTheme={(theme: ThemeMode) => handleUpdateSettings({ theme })}
      />
    </div>
  );
}
