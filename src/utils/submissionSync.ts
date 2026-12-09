import { LeaderboardEntry } from '../types/exam';

// Primary AI Studio Cloud Run backend endpoints (receive student results from *.vercel.app or any device)
export const DEFAULT_SYNC_HUB_URL =
  'https://ais-pre-qcdo3qywzuk3qmrieqiogx-696445825369.asia-southeast1.run.app';
export const DEV_SYNC_HUB_URL =
  'https://ais-dev-qcdo3qywzuk3qmrieqiogx-696445825369.asia-southeast1.run.app';

const SYNC_HUB_STORAGE_KEY = 'math12_sync_hub_url_v1';
const PENDING_QUEUE_STORAGE_KEY = 'math12_pending_submissions_v1';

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

/**
 * Returns candidate API base URLs to sync with:
 * 1. Current origin (works when running directly on AI Studio or full-stack server)
 * 2. Configured / URL-param sync hub URL (works when students open `ontoan12-btxmn.vercel.app`)
 * 3. Shared & Dev AI Studio App URLs
 */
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
 * Sends a student submission to all reachable teacher hub endpoints.
 * If the student is offline, queues it in localStorage and flushes automatically when online.
 */
export async function pushSubmissionToHub(entry: LeaderboardEntry): Promise<boolean> {
  enqueuePendingSubmission(entry);
  const payload = {
    ...entry,
    sourceOrigin: typeof window !== 'undefined' ? window.location.origin : '',
  };

  const bases = getSyncTargetBases();
  let anySuccess = false;

  await Promise.all(
    bases.map(async (base) => {
      try {
        const res = await fetch(`${base}/api/submissions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const contentType = res.headers.get('content-type') || '';
          if (contentType.includes('application/json')) {
            anySuccess = true;
          }
        }
      } catch {
        // target unreachable, ignore
      }
    })
  );

  if (anySuccess) {
    clearPendingSubmission(entry.id);
  }
  return anySuccess;
}

/**
 * Flushes any queued offline submissions to the hub.
 */
export async function flushPendingSubmissions(): Promise<void> {
  const pending = getPendingSubmissions();
  if (pending.length === 0) return;

  const bases = getSyncTargetBases();
  let anySuccess = false;

  await Promise.all(
    bases.map(async (base) => {
      try {
        const res = await fetch(`${base}/api/submissions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ submissions: pending }),
        });
        if (res.ok && (res.headers.get('content-type') || '').includes('application/json')) {
          anySuccess = true;
        }
      } catch {
        // ignore
      }
    })
  );

  if (anySuccess) {
    try {
      localStorage.removeItem(PENDING_QUEUE_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}

/**
 * Fetches all submissions from reachable hub endpoints and merges them with local entries.
 */
export async function fetchSubmissionsFromHub(): Promise<LeaderboardEntry[]> {
  const bases = getSyncTargetBases();
  const mergedMap = new Map<string, LeaderboardEntry>();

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
 * Deletes a submission from reachable hub endpoints.
 */
export async function deleteSubmissionFromHub(id: string): Promise<void> {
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
 * Builds a shareable URL for students (e.g. on vercel.app) that pre-selects the exam
 * and embeds the sync hub parameter so submissions automatically return to the teacher's app.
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
    if (targetHub && targetHub !== url.origin) {
      url.searchParams.set('hub', targetHub);
    }
    return url.toString();
  } catch {
    return baseDomainUrl;
  }
}
