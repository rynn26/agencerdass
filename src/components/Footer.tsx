import { Download, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, PROMO_CONFIG } from '../config/promoConfig';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateGuide: () => void;
  onOpenDownload: () => void;
  latestVersionLabel?: string;
}

export function Footer({
  onNavigateHome,
  onNavigateGuide,
  onOpenDownload,
  latestVersionLabel,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(
    `Halo Admin ${PROMO_CONFIG.appName}, saya butuh bantuan terkait aplikasi.`
  );

  return (
    <footer className="border-t border-slate-800 bg-[#0B1220] pt-10 pb-8 text-slate-300 sm:pt-14 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-7 sm:gap-10 md:grid-cols-12">
          {/* Brand & Powered by PT Rynz Dev */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D4ED8] text-xs font-extrabold text-white"
              >
                AC
              </span>
              <div>
                <p className="text-base font-extrabold text-white">{PROMO_CONFIG.appName}</p>
                <p className="text-xs text-slate-400">
                  {latestVersionLabel ?? PROMO_CONFIG.appVersion} · {PROMO_CONFIG.minAndroid}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Aplikasi pencatatan otomatis hanya dengan foto struk nota untuk agen BRILink, konter pulsa, dan PPOB. Pisahkan kas fisik vs rekening dan cetak struk thermal Bluetooth.
            </p>

            <div className="mt-5">
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                Powered by
              </span>
              <span className="mt-0.5 block text-sm font-bold tracking-tight text-white">
                {PROMO_CONFIG.companyName}
              </span>
            </div>
          </div>

          {/* Menu */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-wider text-white uppercase">Menu</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400 md:mt-4 md:block md:space-y-2.5">
              <li>
                <a
                  href="#demo"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('demo');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Simulasi Scan Struk
                </a>
              </li>
              <li>
                <a
                  href="#tampilan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('tampilan');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Tampilan Aplikasi
                </a>
              </li>
              <li>
                <a
                  href="#fitur"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('fitur');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Fitur Utama
                </a>
              </li>
              <li>
                <a
                  href="#panduan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateGuide();
                  }}
                  className="font-semibold text-blue-300 transition-colors hover:text-white"
                >
                  Panduan Semua Layar
                </a>
              </li>
              <li>
                <a
                  href="#harga"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('harga');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Harga Token
                </a>
              </li>
              <li>
                <a
                  href="#pembaruan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('pembaruan');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Pembaruan &amp; Fitur Baru
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('faq');
                  }}
                  className="transition-colors hover:text-white"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Layanan & Bantuan */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold tracking-wider text-white uppercase">
              Layanan &amp; Bantuan
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Butuh file APK langsung, isi saldo token, atau panduan sambungkan printer thermal Bluetooth?
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onOpenDownload}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#2563EB]"
              >
                <Download className="h-3.5 w-3.5" />
                Download APK
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-bold text-emerald-400 transition-colors hover:border-emerald-500/50 hover:bg-slate-800"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp CS Admin
              </a>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              Support Printer Thermal ESC/POS 58mm &amp; 80mm
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer Bar */}
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-800 pt-6 pb-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:pb-6 sm:pr-44">
          <p>
            &copy; {currentYear} {PROMO_CONFIG.companyName}. Seluruh hak cipta dilindungi.
          </p>
          <p className="text-[11px] text-slate-500">
            Alat bantu pembukuan independen untuk agen konter &amp; PPOB, bukan aplikasi resmi milik bank tertentu.
          </p>
        </div>
      </div>
    </footer>
  );
}
