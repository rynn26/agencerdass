/**
 * Konfigurasi pusat promosi website Agen Cerdas.
 * Ubah `whatsappNumber` dan `apkDownloadUrl` di sini sebelum deploy ke produksi.
 */
export const PROMO_CONFIG = {
  appName: 'Agen Cerdas',
  shortName: 'Agen Cerdas',
  companyName: 'PT Rynz Digital Creative',
  appVersion: 'v1.0.1',
  apkSize: '~26 MB',
  minAndroid: 'Android 7.0+',
  /**
   * Ganti dengan nomor WhatsApp Admin CS Anda dalam format internasional tanpa '+' (contoh: 6281234567890).
   */
  whatsappNumber: '6281230735844',
  /**
   * Link APK rilis dasar & konfigurasi Supabase publik untuk sinkronisasi rilis + changelog otomatis.
   */
  apkFileName: 'agen-cerdas-v1.0.1-b2.apk',
  apkDownloadUrl:
    'https://tlxnbxyfivuwnyufolbs.supabase.co/storage/v1/object/public/app-releases/agen-cerdas-v1.0.1-b2.apk',
  supabaseUrl: 'https://tlxnbxyfivuwnyufolbs.supabase.co',
  supabaseAnonKey: 'sb_publishable_WAHqPjzIeFQrTCeUtBZx1g_gccgCCGt',
  defaultReleaseBuild: 2,
  defaultReleaseChangelog:
    '• Integrasi monitoring crash Sentry\n• Sistem pembaruan otomatis (In-App Update) langsung dari aplikasi\n• Penandatanganan Release Keystore permanen',
  freeScanQuota: 10,
  tokenPriceIdr: 100,
} as const;

export function isPlaceholderApkUrl(url: string = PROMO_CONFIG.apkDownloadUrl): boolean {
  const trimmed = url.trim();
  return !trimmed || trimmed === '#';
}

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = PROMO_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(amount: number, withPrefix = true): string {
  const absFormatted = new Intl.NumberFormat('id-ID').format(Math.abs(Math.round(amount)));
  const sign = amount < 0 ? '-' : '';
  return withPrefix ? `${sign}Rp ${absFormatted}` : `${sign}${absFormatted}`;
}

export function formatSignedRupiah(amount: number): string {
  const absFormatted = new Intl.NumberFormat('id-ID').format(Math.abs(Math.round(amount)));
  if (amount > 0) return `+Rp ${absFormatted}`;
  if (amount < 0) return `-Rp ${absFormatted}`;
  return 'Rp 0';
}
