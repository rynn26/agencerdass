import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, PROMO_CONFIG } from '../config/promoConfig';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

const FAQS = [
  {
    q: 'Apakah data pembukuan aman kalau HP rusak atau ganti HP baru?',
    a: 'Aman. Data transaksi, kasbon, rekening bank, dan pengaturan cabang tersinkronisasi ke cloud secara terpisah per akun konter Anda. Saat ganti HP, cukup login kembali untuk memulihkan data.',
  },
  {
    q: 'Apakah wajib bayar biaya langganan bulanan?',
    a: 'Tidak wajib. Aplikasi memakai sistem token Scan Struk mulai Rp 10.000 (100 token, Rp 100/scan) yang tidak hangus setiap bulan. Anda juga langsung mendapatkan 10x token gratis saat pertama kali install.',
  },
  {
    q: 'Printer Bluetooth merek apa saja yang bisa dipakai cetak struk?',
    a: 'Mendukung printer thermal Bluetooth standar ESC/POS ukuran kertas 58mm maupun 80mm yang umum dipakai di konter (seperti Eppos, Zjiang, Panda, Iware, VSC, dan sejenisnya).',
  },
  {
    q: 'Jika punya karyawan kasir, apakah kasir bisa melihat semua data cabang?',
    a: 'Pemilik (Owner) memegang PIN Owner dan bisa membuat akun kasir dengan PIN terpisah serta mengunci kasir ke cabang tertentu. Laporan gabungan dan manajemen cabang tetap dipegang Owner.',
  },
  {
    q: 'Bagaimana cara isi ulang saldo token atau klaim kode promo?',
    a: 'Di dalam aplikasi buka menu Isi Saldo / Kuota, salin ID Perangkat Anda, lalu pilih paket Rp 10.000 atau Rp 20.000 untuk terhubung otomatis ke WhatsApp Admin. Jika punya Kode Teman, masukkan kode di menu Klaim Promo.',
  },
  {
    q: 'Bagaimana cara install aplikasi Android (file APK)?',
    a: 'Klik tombol Download APK Gratis di halaman ini, buka file APK yang selesai diunduh di HP Android Anda, lalu izinkan pemasangan dari sumber ini (Install Unknown Apps) saat diminta sistem Android.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const waUrl = buildWhatsAppUrl(
    `Halo Admin ${PROMO_CONFIG.appName}, ada hal yang ingin saya tanyakan sebelum install.`
  );

  return (
    <section className="bg-white py-10 sm:py-24">
      <div id="faq" className="scroll-mt-24 mx-auto grid max-w-6xl gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-4">
          <p className="text-sm font-semibold text-[#1D4ED8]">FAQ</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Pertanyaan yang sering diajukan
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Butuh penjelasan lebih lanjut soal printer Bluetooth atau cara pindah pembukuan dari buku tulis?
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:underline"
          >
            <MessageCircle className="h-4 w-4 text-[#059669]" />
            Chat CS WhatsApp Admin
          </a>
        </Reveal>

        <div className="divide-y divide-slate-200/90 border-y border-slate-200/90 lg:col-span-8">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-3.5 text-left sm:py-5"
                >
                  <span className="text-sm font-bold text-slate-900 sm:text-base">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 text-xs leading-relaxed text-slate-600 sm:pb-5 sm:text-sm">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
