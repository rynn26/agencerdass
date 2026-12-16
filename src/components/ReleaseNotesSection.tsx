import { motion } from 'motion/react';
import {
  CheckCircle2,
  Download,
  History,
  Info,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { PROMO_CONFIG } from '../config/promoConfig';
import {
  deriveApkFileName,
  formatReleaseDate,
  parseChangelogLines,
  type WebAppRelease,
} from '../services/releasesService';
import { Reveal } from './MotionPrimitives';

interface ReleaseNotesSectionProps {
  releases: WebAppRelease[];
  latest: WebAppRelease;
  isLive: boolean;
  onOpenDownload: () => void;
}

export function ReleaseNotesSection({
  releases,
  latest,
  isLive,
  onOpenDownload,
}: ReleaseNotesSectionProps) {
  const latestItems = parseChangelogLines(latest.changelog);
  const olderReleases = releases.slice(1);

  return (
    <section className="border-t border-slate-200/70 bg-[#FAF8F5] py-12 sm:py-24">
      <div id="pembaruan" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                <Sparkles className="h-3.5 w-3.5" />
                Pembaruan &amp; Rilis Aplikasi
                {isLive && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-[#059669]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                    LIVE
                  </span>
                )}
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Download versi terbaru &amp; lihat fitur baru
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Setiap pembaruan fitur, perbaikan performa, dan file APK resmi langsung tampil otomatis di halaman ini.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Latest Release Card */}
        <Reveal delay={0.05} className="mt-7">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200/80 bg-gradient-to-r from-blue-50/70 via-white to-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-xl bg-[#1D4ED8] px-3 py-1 text-sm font-extrabold text-white">
                    v{latest.versionName}
                  </span>
                  <span className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700">
                    Build {latest.buildNumber}
                  </span>
                  <span className="inline-flex items-center rounded-xl bg-emerald-50 px-2.5 py-1 text-xs font-bold text-[#059669]">
                    Versi Terbaru
                  </span>
                  {latest.isForceUpdate && (
                    <span className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      Update Wajib
                    </span>
                  )}
                </div>

                <span className="text-xs font-semibold text-slate-500">
                  {formatReleaseDate(latest.createdAt)} · {PROMO_CONFIG.apkSize} · {PROMO_CONFIG.minAndroid}
                </span>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Penjelasan Pembaruan &amp; Fitur
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {latestItems.map((line, index) => (
                      <li
                        key={`${latest.id}-${index}`}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2.5 lg:col-span-5">
                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    href={latest.apkUrl}
                    download={deriveApkFileName(latest)}
                    className="btn-shimmer inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-all hover:from-[#1E40AF] hover:to-[#1D4ED8]"
                  >
                    <Download className="h-4 w-4" />
                    Download APK v{latest.versionName}
                  </motion.a>
                  <button
                    type="button"
                    onClick={onOpenDownload}
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    <Info className="h-3.5 w-3.5 text-[#1D4ED8]" />
                    Lihat Panduan Install APK
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 bg-slate-50/80 px-5 py-3.5 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div className="flex items-center gap-2">
                <RefreshCw className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                <span>
                  Sudah install {PROMO_CONFIG.appName}? Popup pembaruan akan muncul otomatis di dalam aplikasi saat versi baru dirilis.
                </span>
              </div>
              <span className="font-semibold text-slate-500">
                Data &amp; saldo tetap aman saat update
              </span>
            </div>
          </div>
        </Reveal>

        {/* Older Releases History */}
        {olderReleases.length > 0 && (
          <Reveal delay={0.1} className="mt-8">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-500 uppercase">
              <History className="h-3.5 w-3.5" />
              Riwayat Pembaruan Sebelumnya
            </div>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {olderReleases.map((rel) => {
                const items = parseChangelogLines(rel.changelog);
                return (
                  <div
                    key={rel.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-extrabold text-slate-800">
                            v{rel.versionName}
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            Build {rel.buildNumber}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">
                          {formatReleaseDate(rel.createdAt)}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-1.5">
                        {items.map((line, idx) => (
                          <li
                            key={`${rel.id}-${idx}`}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <a
                        href={rel.apkUrl}
                        download={deriveApkFileName(rel)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Unduh v{rel.versionName}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
