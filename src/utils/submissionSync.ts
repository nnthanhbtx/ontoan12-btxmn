import {
  collection,
  doc,
  setDoc,
  getDocs,
  deleteDoc,
  onSnapshot,
  query,
  where,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import {
  db,
  ROOM_CODE,
  SUBMISSIONS_COLLECTION,
  OperationType,
  handleFirestoreError,
} from '../firebase';
import { LeaderboardEntry } from '../types/exam';

// Primary AI Studio Cloud Run backend endpoints (fallback / secondary sync alongside Firebase Firestore)
export const DEFAULT_SYNC_HUB_URL =
  'https://ais-pre-qcdo3qywzuk3qmrieqiogx-696445825369.asia-southeast1.run.app';
export const DEV_SYNC_HUB_URL =
  'https://ais-dev-qcdo3qywzuk3qmrieqiogx-696445825369.asia-southeast1.run.app';

const SYNC_HUB_STORAGE_KEY = 'math12_sync_hub_url_v1';
const PENDING_QUEUE_STORAGE_KEY = 'math12_pending_submissions_v1';

export function sanitizeId(rawId: string): string {
  const cleaned = String(rawId || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 128);
  return cleaned || `sub_${Date.now()}`;
}

/**
 * Sanitizes a LeaderboardEntry so it strictly satisfies the firebase-blueprint.json
 * and firestore.rules schema constraints before writing to Firestore.
 */
function buildFirestoreSubmissionPayload(entry: LeaderboardEntry, docId: string) {
  const validRanks = ['Xuất sắc', 'Giỏi', 'Khá', 'Trung bình', 'Cần cố gắng'] as const;
  const totalScore = Math.max(0, Math.min(10, Number(entry.totalScore) || 0));
  const rank = validRanks.includes(entry.rank as any)
    ? entry.rank
    : totalScore >= 9
    ? 'Xuất sắc'
    : totalScore >= 8
    ? 'Giỏi'
    : totalScore >= 6.5
    ? 'Khá'
    : totalScore >= 5
    ? 'Trung bình'
    : 'Cần cố gắng';

  const submittedAt =
    entry.submittedAt &&
    entry.submittedAt.length >= 10 &&
    entry.submittedAt.length <= 40
      ? entry.submittedAt
      : new Date().toISOString();

  const sourceOrigin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin.slice(0, 200)
      : '';

  return {
    id: docId,
    roomCode: ROOM_CODE,
    studentName: (String(entry.studentName || 'Học sinh').trim() || 'Học sinh').slice(0, 120),
    className: (String(entry.className || '12A1').trim() || '12A1').slice(0, 40),
    examId: sanitizeId(entry.examId || 'de-so-01'),
    examTitle: (String(entry.examTitle || 'Đề ôn tập').trim() || 'Đề ôn tập').slice(0, 240),
    totalScore,
    part1Score: Math.max(0, Math.min(10, Number(entry.part1Score) || 0)),
    part2Score: Math.max(0, Math.min(10, Number(entry.part2Score) || 0)),
    part3Score: Math.max(0, Math.min(10, Number(entry.part3Score) || 0)),
    part4Score: Math.max(0, Math.min(10, Number(entry.part4Score) || 0)),
    durationSeconds: Math.max(1, Math.min(86400, Math.round(Number(entry.durationSeconds) || 60))),
    rank,
    submittedAt,
    violationCount: Math.max(0, Math.min(500, Math.round(Number(entry.violationCount) || 0))),
    sourceOrigin,
    createdAt: serverTimestamp(),
  };
}

function mapDocDataToLeaderboardEntry(data: any): LeaderboardEntry | null {
  if (!data || !data.id) return null;
  return {
    id: String(data.id),
    studentName: String(data.studentName || 'Học sinh'),
    className: String(data.className || '12A1'),
    examId: String(data.examId || 'de-so-01'),
    examTitle: String(data.examTitle || 'Đề ôn tập'),
    totalScore: Number(data.totalScore) || 0,
    part1Score: Number(data.part1Score) || 0,
    part2Score: Number(data.part2Score) || 0,
    part3Score: Number(data.part3Score) || 0,
    part4Score: Number(data.part4Score) || 0,
    durationSeconds: Number(data.durationSeconds) || 60,
    rank: data.rank || 'Khá',
    submittedAt: String(data.submittedAt || new Date().toISOString()),
    violationCount: Number(data.violationCount) || 0,
  };
}

/**
 * Subscribes to live Firestore updates on /examSubmissions so the teacher sees student submissions
 * from *.vercel.app or any device in real-time (instant push without refreshing).
 */
export function subscribeToFirestoreSubmissions(
  onUpdate: (entries: LeaderboardEntry[]) => void
): () => void {
  const q = query(
    collection(db, SUBMISSIONS_COLLECTION),
    where('roomCode', '==', ROOM_CODE),
    limit(500)
  );

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const list: LeaderboardEntry[] = [];
      snapshot.forEach((docSnap) => {
        const mapped = mapDocDataToLeaderboardEntry(docSnap.data());
        if (mapped) list.push(mapped);
      });
      onUpdate(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, SUBMISSIONS_COLLECTION);
      } catch {
        // Logged via handleFirestoreError
      }
    }
  );

  return unsubscribe;
}

export function getConfiguredSyncHubUrl(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramHub = params.get('hub') || params.get('sync');
    if (paramHub && paramHub.startsWith('http')) {
      const cleaned = paramHub.replace(/\/+$/, '');
      localStorage.setItem(SYNC_HUB_STORAGE_KEY, cleaned);
      return cleaned;
    }
    const stored = localStorage.getItem(SYNC_HUB_STORAGE_KEY);
    if (stored && stored.startsWith('http')) {
      return stored.replace(/\/+$/, '');
    }
  } catch {
    // ignore
  }
  return DEFAULT_SYNC_HUB_URL;
}

export function setConfiguredSyncHubUrl(url: string): void {
  try {
    const cleaned = url.trim().replace(/\/+$/, '');
    if (cleaned) {
      localStorage.setItem(SYNC_HUB_STORAGE_KEY, cleaned);
    } else {
      localStorage.removeItem(SYNC_HUB_STORAGE_KEY);
    }
  } catch {
    // ignore
  }
}

export function getSyncTargetBases(): string[] {
  const bases = new Set<string>();
  try {
    if (typeof window !== 'undefined' && window.location?.origin) {
      bases.add(window.location.origin.replace(/\/+$/, ''));
    }
  } catch {
    // ignore
  }
  bases.add(getConfiguredSyncHubUrl());
  bases.add(DEFAULT_SYNC_HUB_URL);
  bases.add(DEV_SYNC_HUB_URL);
  return Array.from(bases).filter(Boolean);
}

export function enqueuePendingSubmission(entry: LeaderboardEntry): void {
  try {
    const raw = localStorage.getItem(PENDING_QUEUE_STORAGE_KEY);
    const list: LeaderboardEntry[] = raw ? JSON.parse(raw) : [];
    if (!list.some((item) => item.id === entry.id)) {
      list.push(entry);
      localStorage.setItem(PENDING_QUEUE_STORAGE_KEY, JSON.stringify(list.slice(-200)));
    }
  } catch {
    // ignore
  }
}

export function clearPendingSubmission(id: string): void {
  try {
    const raw = localStorage.getItem(PENDING_QUEUE_STORAGE_KEY);
    if (!raw) return;
    const list: LeaderboardEntry[] = JSON.parse(raw);
    const filtered = list.filter((item) => item.id !== id);
    localStorage.setItem(PENDING_QUEUE_STORAGE_KEY, JSON.stringify(filtered));
  } catch {
    // ignore
  }
}

export function getPendingSubmissions(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(PENDING_QUEUE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Writes a student submission directly to Firebase Firestore (works 24/7 from any static vercel.app link)
 * AND pushes to any reachable HTTP hub endpoints.
 */
export async function pushSubmissionToHub(entry: LeaderboardEntry): Promise<boolean> {
  const cleanId = sanitizeId(entry.id);
  const normalizedEntry: LeaderboardEntry = { ...entry, id: cleanId };
  enqueuePendingSubmission(normalizedEntry);

  let firestoreSuccess = false;
  try {
    const payload = buildFirestoreSubmissionPayload(normalizedEntry, cleanId);
    await setDoc(doc(db, SUBMISSIONS_COLLECTION, cleanId), payload);
    firestoreSuccess = true;
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.CREATE, `${SUBMISSIONS_COLLECTION}/${cleanId}`);
    } catch {
      // Logged via handleFirestoreError
    }
  }

  const httpPayload = {
    ...normalizedEntry,
    sourceOrigin: typeof window !== 'undefined' ? window.location.origin : '',
  };

  const bases = getSyncTargetBases();
  let httpSuccess = false;

  await Promise.all(
    bases.map(async (base) => {
      try {
        const res = await fetch(`${base}/api/submissions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(httpPayload),
        });
        if (res.ok && (res.headers.get('content-type') || '').includes('application/json')) {
          httpSuccess = true;
        }
      } catch {
        // ignore
      }
    })
  );

  if (firestoreSuccess || httpSuccess) {
    clearPendingSubmission(cleanId);
    clearPendingSubmission(entry.id);
  }
  return firestoreSuccess || httpSuccess;
}

/**
 * Flushes any queued offline submissions to Firebase Firestore and HTTP hub.
 */
export async function flushPendingSubmissions(): Promise<void> {
  const pending = getPendingSubmissions();
  if (pending.length === 0) return;

  for (const item of pending) {
    await pushSubmissionToHub(item);
  }
}

/**
 * Fetches all submissions from Firebase Firestore AND reachable HTTP hub endpoints.
 */
export async function fetchSubmissionsFromHub(): Promise<LeaderboardEntry[]> {
  const mergedMap = new Map<string, LeaderboardEntry>();

  // 1. Fetch from Firebase Firestore
  try {
    const q = query(
      collection(db, SUBMISSIONS_COLLECTION),
      where('roomCode', '==', ROOM_CODE),
      limit(500)
    );
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const mapped = mapDocDataToLeaderboardEntry(docSnap.data());
      if (mapped && !mergedMap.has(mapped.id)) {
        mergedMap.set(mapped.id, mapped);
      }
    });
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.LIST, SUBMISSIONS_COLLECTION);
    } catch {
      // Logged via handleFirestoreError
    }
  }

  // 2. Fetch from HTTP hub endpoints
  const bases = getSyncTargetBases();
  await Promise.all(
    bases.map(async (base) => {
      try {
        const res = await fetch(`${base}/api/submissions`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) return;
        const data = await res.json();
        if (Array.isArray(data?.submissions)) {
          for (const item of data.submissions) {
            if (item && item.id && !mergedMap.has(item.id)) {
              mergedMap.set(item.id, item);
            }
          }
        }
      } catch {
        // ignore
      }
    })
  );

  return Array.from(mergedMap.values());
}

/**
 * Deletes a submission from Firebase Firestore and HTTP hub endpoints.
 */
export async function deleteSubmissionFromHub(id: string): Promise<void> {
  const cleanId = sanitizeId(id);
  try {
    await deleteDoc(doc(db, SUBMISSIONS_COLLECTION, cleanId));
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.DELETE, `${SUBMISSIONS_COLLECTION}/${cleanId}`);
    } catch {
      // Logged via handleFirestoreError
    }
  }

  const bases = getSyncTargetBases();
  await Promise.all(
    bases.map(async (base) => {
      try {
        await fetch(`${base}/api/submissions/${encodeURIComponent(id)}`, {
          method: 'DELETE',
        });
      } catch {
        // ignore
      }
    })
  );
}

/**
 * Merges two lists of LeaderboardEntry deduplicated by id, sorted newest first.
 */
export function mergeLeaderboardEntries(
  localEntries: LeaderboardEntry[],
  remoteEntries: LeaderboardEntry[]
): LeaderboardEntry[] {
  const byId = new Map<string, LeaderboardEntry>();
  for (const item of localEntries) {
    if (item && item.id) {
      byId.set(item.id, item);
    }
  }
  for (const item of remoteEntries) {
    if (item && item.id) {
      const existing = byId.get(item.id);
      byId.set(item.id, {
        ...item,
        isCurrentUser: existing?.isCurrentUser || item.isCurrentUser || false,
      });
    }
  }
  return Array.from(byId.values()).sort((a, b) => {
    const tA = Date.parse(a.submittedAt || '') || 0;
    const tB = Date.parse(b.submittedAt || '') || 0;
    return tB - tA;
  });
}

/**
 * Builds a shareable URL for students (e.g. on vercel.app) that pre-selects the exam.
 * Since Firebase Firestore config is bundled inside the app, any vercel.app deployment
 * automatically writes directly to the same Firestore database.
 */
export function buildStudentShareLink(
  baseDomainUrl: string,
  examId: string,
  hubUrl?: string
): string {
  try {
    const rawBase = baseDomainUrl.trim() || window.location.origin;
    const withProtocol = rawBase.startsWith('http') ? rawBase : `https://${rawBase}`;
    const url = new URL(withProtocol);
    if (examId && examId !== 'all') {
      url.searchParams.set('exam', examId);
    }
    const targetHub = (hubUrl || getConfiguredSyncHubUrl()).trim().replace(/\/+$/, '');
    if (targetHub && targetHub !== url.origin && !url.hostname.includes('vercel.app')) {
      url.searchParams.set('hub', targetHub);
    }
    return url.toString();
  } catch {
    return baseDomainUrl;
  }
}
