import { KaizenDraft, KaizenReport } from '../types/kaizen';

const DB_NAME = 'IE_6S_Kaizen_Studio_DB';
const DB_VERSION = 1;
const STORE_NAME = 'kaizen_reports';
const LS_FALLBACK_KEY = 'ie_6s_kaizen_records_fallback_v1';
const LS_DRAFT_KEY = 'ie_6s_kaizen_active_draft_v1';

let useLocalStorageOnly = false;

function openIndexedDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function readFallbackList(): KaizenReport[] {
  try {
    const raw = window.localStorage.getItem(LS_FALLBACK_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as KaizenReport[]) : [];
  } catch {
    return [];
  }
}

function writeFallbackList(list: KaizenReport[]): void {
  try {
    window.localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors in fallback mode
  }
}

export async function dbGetAll(): Promise<KaizenReport[]> {
  if (useLocalStorageOnly) {
    return readFallbackList();
  }
  try {
    const db = await openIndexedDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as KaizenReport[]) || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    useLocalStorageOnly = true;
    return readFallbackList();
  }
}

export async function dbPut(record: KaizenReport): Promise<boolean> {
  if (useLocalStorageOnly) {
    const list = readFallbackList();
    const idx = list.findIndex((item) => item.id === record.id);
    if (idx >= 0) {
      list[idx] = record;
    } else {
      list.unshift(record);
    }
    writeFallbackList(list);
    return true;
  }
  try {
    const db = await openIndexedDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  } catch {
    useLocalStorageOnly = true;
    return dbPut(record);
  }
}

export async function dbDelete(id: string): Promise<boolean> {
  if (useLocalStorageOnly) {
    const list = readFallbackList().filter((item) => item.id !== id);
    writeFallbackList(list);
    return true;
  }
  try {
    const db = await openIndexedDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  } catch {
    useLocalStorageOnly = true;
    return dbDelete(id);
  }
}

export function saveWorkingDraft(report: KaizenReport, activeReportId: string | null): void {
  try {
    const draft: KaizenDraft = {
      ...report,
      activeReportId,
    };
    window.localStorage.setItem(LS_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Ignore if localStorage quota is exceeded by large image data
  }
}

export function loadWorkingDraft(): KaizenDraft | null {
  try {
    const raw = window.localStorage.getItem(LS_DRAFT_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as KaizenDraft;
    }
    return null;
  } catch {
    return null;
  }
}
