import type { ChatMessage, FollowUpEntry, ScanRecord, UserSettings } from '../types';

const SCANS_KEY = 'plantguard_scans_v1';
const SETTINGS_KEY = 'plantguard_settings_v1';
const CHAT_KEY = 'plantguard_chat_v1';
const MAX_STORED_SCANS = 30;

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  language: 'en',
  speechRate: 1.0,
  autoCompressImages: true,
  saveScansLocally: true,
};

export function loadSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<UserSettings>;
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      language: parsed.language === 'hi' ? 'hi' : 'en',
      speechRate:
        typeof parsed.speechRate === 'number' && parsed.speechRate >= 0.7 && parsed.speechRate <= 1.4
          ? parsed.speechRate
          : 1.0,
      autoCompressImages: parsed.autoCompressImages !== false,
      saveScansLocally: parsed.saveScansLocally !== false,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors for settings
  }
}

export function loadScans(): ScanRecord[] {
  try {
    const raw = localStorage.getItem(SCANS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ScanRecord =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.createdAt === 'string' &&
        typeof item.report === 'object',
    );
  } catch {
    return [];
  }
}

export function saveScans(scans: ScanRecord[]): ScanRecord[] {
  const trimmed = scans.slice(0, MAX_STORED_SCANS);
  try {
    localStorage.setItem(SCANS_KEY, JSON.stringify(trimmed));
    return trimmed;
  } catch {
    // Quota exceeded: drop oldest scans until it fits
    let reduced = [...trimmed];
    while (reduced.length > 1) {
      reduced = reduced.slice(0, reduced.length - 1);
      try {
        localStorage.setItem(SCANS_KEY, JSON.stringify(reduced));
        return reduced;
      } catch {
        // continue trimming
      }
    }
    return reduced;
  }
}

export function addScanRecord(record: ScanRecord): ScanRecord[] {
  const existing = loadScans();
  return saveScans([record, ...existing]);
}

export function deleteScanRecord(scanId: string): ScanRecord[] {
  const existing = loadScans().filter((s) => s.id !== scanId);
  return saveScans(existing);
}

export function addFollowUpToScan(scanId: string, entry: FollowUpEntry): ScanRecord[] {
  const updated = loadScans().map((scan) =>
    scan.id === scanId ? { ...scan, followUps: [entry, ...(scan.followUps || [])] } : scan,
  );
  return saveScans(updated);
}

export function clearAllScans(): void {
  try {
    localStorage.removeItem(SCANS_KEY);
  } catch {
    // ignore
  }
}

export function loadChatMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveChatMessages(messages: ChatMessage[]): void {
  try {
    localStorage.setItem(CHAT_KEY, JSON.stringify(messages.slice(-40)));
  } catch {
    // ignore
  }
}

export function clearChatMessages(): void {
  try {
    localStorage.removeItem(CHAT_KEY);
  } catch {
    // ignore
  }
}
