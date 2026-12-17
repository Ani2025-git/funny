import {
  DEFAULT_BUCKET_LIST,
  DEFAULT_LETTERS,
  DEFAULT_MILESTONES,
  DEFAULT_NOTES,
} from '../data/loveRegistryData';

export const STORAGE_KEYS = {
  milestones: 'love_registry_milestones_v1',
  photos: 'love_registry_photos_v1',
  notes: 'love_registry_notes_v1',
  bucketList: 'love_registry_bucket_v1',
  letters: 'love_registry_letters_v1',
  unlocked: 'love_registry_unlocked_session',
};

export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getInitialData() {
  return {
    milestones: loadFromStorage(STORAGE_KEYS.milestones, DEFAULT_MILESTONES),
    photos: loadFromStorage(STORAGE_KEYS.photos, []),
    notes: loadFromStorage(STORAGE_KEYS.notes, DEFAULT_NOTES),
    bucketList: loadFromStorage(STORAGE_KEYS.bucketList, DEFAULT_BUCKET_LIST),
    letters: loadFromStorage(STORAGE_KEYS.letters, DEFAULT_LETTERS),
  };
}

export function exportBackupJson(data) {
  const payload = {
    app: 'Love Registry — Animesh Mishra & Shreya Kapat',
    registryId: 'LR-AS-20250815',
    exportedAt: new Date().toISOString(),
    data,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `love-registry-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
