import { CheckCircle2, Printer, Smartphone, Sparkles, Wallet } from 'lucide-react';
import { AnimatedCounter, Reveal } from './MotionPrimitives';

const COMPATIBLE_ECOSYSTEM: {
  name: string;
  tag: string;
  tone: 'blue' | 'emerald' | 'slate';
}[] = [
  { name: 'EDC BRI / BRILink', tag: 'Struk EDC', tone: 'blue' },
  { name: 'BRImo', tag: 'm-Banking', tone: 'blue' },
  { name: 'BCA Mobile', tag: 'm-Banking', tone: 'blue' },
  { name: "Livin' Mandiri", tag: 'm-Banking', tone: 'blue' },
  { name: 'BNI Wondr', tag: 'm-Banking', tone: 'blue' },
  { name: 'DANA', tag: 'E-Wallet', tone: 'emerald' },
  { name: 'OVO', tag: 'E-Wallet', tone: 'emerald' },
  { name: 'GoPay', tag: 'E-Wallet', tone: 'emerald' },
  { name: 'ShopeePay', tag: 'E-Wallet', tone: 'emerald' },
  { name: 'SeaBank', tag: 'Bank Digital', tone: 'blue' },
  { name: 'QRIS', tag: 'Semua Bank', tone: 'emerald' },
  { name: 'Printer Thermal 58mm', tag: 'Bluetooth', tone: 'slate' },
  { name: 'Printer Thermal 80mm', tag: 'Bluetooth', tone: 'slate' },
  { name: 'Pulsa & PPOB', tag: 'Multi Produk', tone: 'slate' },
];

const METRICS = [
  {
    icon: Wallet,
    prefix: 'Rp ',
    value: 100,
    suffix: '',
    label: 'Biaya per scan struk AI',
    sub: 'Catat manual & kasbon Rp 0',
    accentBg: 'bg-blue-50 text-[#1D4ED8]',
  },
  {
    icon: Sparkles,
    prefix: '',
    value: 10,
    suffix: 'x',
    label: 'Token scan gratis awal',
    sub: 'Langsung aktif tanpa kartu kredit',
    accentBg: 'bg-emerald-50 text-[#059669]',
  },
  {
    icon: Smartphone,
    prefix: '± ',
    value: 2,
    suffix: ' detik',
    label: 'Rata-rata baca struk AI',
    sub: 'Nominal & laba terisi otomatis',
    accentBg: 'bg-blue-50 text-[#1D4ED8]',
  },
];

function toneBadgeClass(tone: 'blue' | 'emerald' | 'slate') {
  if (tone === 'emerald') return 'bg-emerald-50 text-[#059669]';
  if (tone === 'blue') return 'bg-blue-50 text-[#1D4ED8]';
  return 'bg-slate-100 text-slate-700';
}

export function CompatibilityMarqueeSection() {
  const track = [...COMPATIBLE_ECOSYSTEM, ...COMPATIBLE_ECOSYSTEM];

  return (
    <section className="border-y border-slate-200/80 bg-white py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Animated Metrics Row */}
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {METRICS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-[#F8F8F6] p-4 sm:p-5"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.accentBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xl font-extrabold text-slate-900 sm:text-2xl">
                      <AnimatedCounter
                        value={item.value}
                        prefix={item.prefix}
                        suffix={item.suffix}
                      />
                    </p>
                    <p className="text-xs font-bold text-slate-800 sm:text-sm">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-slate-500">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Infinite Marquee Label */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 font-bold tracking-wider text-slate-700 uppercase">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
            Mendukung struk &amp; perangkat populer di konter Indonesia
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            <Printer className="h-3.5 w-3.5 text-[#1D4ED8]" />
            Cukup foto atau langsung Share dari m-Banking
          </span>
        </div>

        {/* Marquee Strip */}
        <div className="marquee-container mt-3 py-1">
          <div className="animate-marquee gap-3">
            {track.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex shrink-0 items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-2xs"
              >
                <span className="text-xs font-extrabold whitespace-nowrap text-slate-800 sm:text-sm">
                  {item.name}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-bold whitespace-nowrap ${toneBadgeClass(
                    item.tone
                  )}`}
                >
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
