import { useEffect, useState } from 'react';
import { PROMO_CONFIG } from '../config/promoConfig';

export interface WebAppRelease {
  id: number;
  versionName: string;
  buildNumber: number;
  apkUrl: string;
  changelog: string;
  isForceUpdate: boolean;
  minSupportedBuild: number;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export const FALLBACK_RELEASE: WebAppRelease = {
  id: 1,
  versionName: PROMO_CONFIG.appVersion.replace(/^v/i, ''),
  buildNumber: PROMO_CONFIG.defaultReleaseBuild,
  apkUrl: PROMO_CONFIG.apkDownloadUrl,
  changelog: PROMO_CONFIG.defaultReleaseChangelog,
  isForceUpdate: false,
  minSupportedBuild: 1,
  createdAt: null,
  updatedAt: null,
};

export function parseChangelogLines(changelog: string): string[] {
  const lines = changelog
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*(?:[•\-*]|\d+[.)])\s*/, '').trim())
    .filter(Boolean);

  if (lines.length > 0) return lines;

  return [
    'Peningkatan performa, stabilitas, dan keamanan aplikasi terbaru',
    'Mendukung pembaruan otomatis langsung dari dalam aplikasi',
  ];
}

export function formatReleaseDate(iso?: string | null): string {
  if (!iso) return 'Rilis Resmi';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return 'Rilis Resmi';
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

export function deriveApkFileName(release: WebAppRelease): string {
  try {
    const url = new URL(release.apkUrl);
    const lastSeg = url.pathname.split('/').filter(Boolean).pop();
    if (lastSeg && lastSeg.toLowerCase().endsWith('.apk')) {
      return lastSeg;
    }
  } catch {
    // fallback below
  }
  const safeVersion = release.versionName.replace(/[^0-9A-Za-z._-]/g, '_');
  return `agen-cerdas-v${safeVersion}-b${release.buildNumber}.apk`;
}

export async function fetchActiveAndroidReleases(): Promise<WebAppRelease[]> {
  const endpoint =
    `${PROMO_CONFIG.supabaseUrl}/rest/v1/app_releases` +
    '?platform=eq.android&is_active=eq.true&order=build_number.desc&limit=10';

  const response = await fetch(endpoint, {
    headers: {
      apikey: PROMO_CONFIG.supabaseAnonKey,
      Authorization: `Bearer ${PROMO_CONFIG.supabaseAnonKey}`,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const rows: unknown = await response.json();
  if (!Array.isArray(rows)) return [];

  return rows
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((row) => ({
      id: Number(row.id ?? 0),
      versionName: String(row.version_name ?? '').trim(),
      buildNumber: Number(row.build_number ?? 0),
      apkUrl: String(row.apk_url ?? '').trim(),
      changelog: String(row.changelog ?? '').trim(),
      isForceUpdate: row.is_force_update === true,
      minSupportedBuild: Math.max(1, Number(row.min_supported_build ?? 1)),
      createdAt: typeof row.created_at === 'string' ? row.created_at : null,
      updatedAt: typeof row.updated_at === 'string' ? row.updated_at : null,
    }))
    .filter(
      (rel) =>
        rel.versionName.length > 0 &&
        rel.buildNumber > 0 &&
        rel.apkUrl.startsWith('https://')
    );
}

export function useAppReleases() {
  const [releases, setReleases] = useState<WebAppRelease[]>([FALLBACK_RELEASE]);
  const [isLive, setIsLive] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetchActiveAndroidReleases()
      .then((items) => {
        if (!active) return;
        if (items.length > 0) {
          setReleases(items);
          setIsLive(true);
        }
      })
      .catch(() => {
        // Tetap gunakan FALLBACK_RELEASE agar halaman selalu stabil saat offline
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const latest = releases[0] ?? FALLBACK_RELEASE;
  return { releases, latest, isLive, isLoading };
}
