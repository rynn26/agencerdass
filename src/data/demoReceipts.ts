export type ReceiptCategory =
  | 'TARIK_TUNAI'
  | 'TRANSFER'
  | 'EWALLET'
  | 'PPOB';

export interface DemoReceiptPreset {
  id: string;
  tabLabel: string;
  category: ReceiptCategory;
  sourceLabel: string;
  transactionType: string;
  bankOrProvider: string;
  accountLabel: string;
  refNumber: string;
  timestamp: string;
  nominal: number;
  defaultCustomerAdmin: number;
  bankOrModalFee: number;
  /**
   * Menentukan arah arus kas fisik & rekening agar perhitungan mutasi selalu akurat:
   * - 'cash_out': pelanggan tarik tunai (Kas Fisik keluar nominal, masuk admin; Rekening masuk nominal, terpotong biaya bank)
   * - 'cash_in': pelanggan transfer / top up / bayar tagihan (Kas Fisik masuk nominal + admin; Rekening/Saldo keluar nominal + biaya modal)
   */
  flowDirection: 'cash_out' | 'cash_in';
  aiMemoryMatchNote: string;
  rawSlipLines: { label: string; value: string }[];
  adminPresetOptions: number[];
}

export const DEMO_RECEIPT_PRESETS: DemoReceiptPreset[] = [
  {
    id: 'tarik-tunai-bri',
    tabLabel: 'Tarik Tunai BRI',
    category: 'TARIK_TUNAI',
    sourceLabel: 'Foto Struk EDC BRILink',
    transactionType: 'Tarik Tunai BRILink',
    bankOrProvider: 'BANK BRI (EDC)',
    accountLabel: 'Rekening BRI Utama',
    refNumber: 'REF-849201447',
    timestamp: '14:22 WIB • Hari Ini',
    nominal: 1500000,
    defaultCustomerAdmin: 10000,
    bankOrModalFee: 3000,
    flowDirection: 'cash_out',
    aiMemoryMatchNote: 'Tarif admin Rp 10.000 otomatis dikenali dari Memori Harga Mesin Cerdas (range Rp 1 jt – Rp 2 jt).',
    rawSlipLines: [
      { label: 'AGEN', value: 'AGEN BRILINK BERKAH' },
      { label: 'JENIS', value: 'TARIK TUNAI KARTU DEBIT' },
      { label: 'KARTU', value: '**** **** **** 4821' },
      { label: 'NO. REF', value: '849201447' },
      { label: 'NOMINAL', value: 'Rp 1.500.000' },
      { label: 'BIAYA EDC', value: 'Rp 3.000' },
      { label: 'STATUS', value: 'BERHASIL / APPROVED' },
    ],
    adminPresetOptions: [8000, 10000, 12000, 15000],
  },
  {
    id: 'transfer-bri-bca',
    tabLabel: 'Transfer Antar Bank',
    category: 'TRANSFER',
    sourceLabel: 'Share Screenshot m-Banking',
    transactionType: 'Transfer BRI ke BCA',
    bankOrProvider: 'BRImo → BCA',
    accountLabel: 'Rekening BRI Utama',
    refNumber: 'TRF-209441820',
    timestamp: '15:08 WIB • Hari Ini',
    nominal: 2000000,
    defaultCustomerAdmin: 15000,
    bankOrModalFee: 6500,
    flowDirection: 'cash_in',
    aiMemoryMatchNote: 'Transfer lintas bank + biaya admin BI-FAST/RTOL tercatat otomatis.',
    rawSlipLines: [
      { label: 'SUMBER', value: 'BRImo MOBILE BANKING' },
      { label: 'TUJUAN', value: 'BCA - 7310***892' },
      { label: 'PENERIMA', value: 'A/N HENDRA WIJAYA' },
      { label: 'NO. REF', value: '209441820' },
      { label: 'NOMINAL', value: 'Rp 2.000.000' },
      { label: 'BIAYA BANK', value: 'Rp 6.500' },
      { label: 'STATUS', value: 'TRANSAKSI BERHASIL' },
    ],
    adminPresetOptions: [10000, 12000, 15000, 20000],
  },
  {
    id: 'topup-dana',
    tabLabel: 'Top Up DANA',
    category: 'EWALLET',
    sourceLabel: 'Share Bukti Top Up E-Wallet',
    transactionType: 'Top Up Saldo DANA',
    bankOrProvider: 'DANA • 0857-****-9102',
    accountLabel: 'Saldo DANA Agen',
    refNumber: 'DN-552918304',
    timestamp: '15:41 WIB • Hari Ini',
    nominal: 300000,
    defaultCustomerAdmin: 5000,
    bankOrModalFee: 1500,
    flowDirection: 'cash_in',
    aiMemoryMatchNote: 'Harga modal top up e-wallet Rp 1.500 diingat dari transaksi sebelumnya.',
    rawSlipLines: [
      { label: 'LAYANAN', value: 'TOP UP DANA / E-WALLET' },
      { label: 'NO. HP', value: '0857-****-9102' },
      { label: 'NAMA AKUN', value: 'SITI AMINAH' },
      { label: 'ID ORDER', value: 'DN-552918304' },
      { label: 'NOMINAL', value: 'Rp 300.000' },
      { label: 'BIAYA MODAL', value: 'Rp 1.500' },
      { label: 'STATUS', value: 'SUKSES TERKIRIM' },
    ],
    adminPresetOptions: [3000, 4000, 5000, 7000],
  },
  {
    id: 'tagihan-pln',
    tabLabel: 'Tagihan PLN',
    category: 'PPOB',
    sourceLabel: 'Foto / Share Struk PPOB',
    transactionType: 'Bayar Listrik Pascabayar',
    bankOrProvider: 'PLN • ID 538410294812',
    accountLabel: 'Saldo Server PPOB',
    refNumber: 'PLN-774120931',
    timestamp: '16:05 WIB • Hari Ini',
    nominal: 247500,
    defaultCustomerAdmin: 5000,
    bankOrModalFee: 2000,
    flowDirection: 'cash_in',
    aiMemoryMatchNote: 'Nomor ID Pelanggan & biaya admin PPOB langsung masuk ke struk thermal.',
    rawSlipLines: [
      { label: 'PRODUK', value: 'PLN PASCABAYAR' },
      { label: 'ID PEL', value: '538410294812' },
      { label: 'NAMA', value: 'BUDI SANTOSO / R1M-900VA' },
      { label: 'PERIODE', value: 'DESEMBER 2026' },
      { label: 'TAGIHAN', value: 'Rp 247.500' },
      { label: 'ADMIN SERVER', value: 'Rp 2.000' },
      { label: 'STATUS', value: 'LUNAS' },
    ],
    adminPresetOptions: [3000, 4000, 5000, 6000],
  },
];

export interface CalculatedMutation {
  netProfit: number;
  kasFisikDelta: number;
  rekeningDelta: number;
  totalPelangganBayar: number;
}

export function calculateReceiptMutation(
  preset: DemoReceiptPreset,
  customerAdmin: number
): CalculatedMutation {
  const netProfit = customerAdmin - preset.bankOrModalFee;

  if (preset.flowDirection === 'cash_out') {
    // Pelanggan tarik tunai: agen keluarkan uang tunai sebesar nominal dan terima uang admin tunai,
    // sedangkan rekening bank agen bertambah nominal dikurangi biaya EDC bank.
    const kasFisikDelta = -preset.nominal + customerAdmin;
    const rekeningDelta = preset.nominal - preset.bankOrModalFee;
    return {
      netProfit,
      kasFisikDelta,
      rekeningDelta,
      totalPelangganBayar: preset.nominal,
    };
  }

  // Pelanggan bayar tunai (nominal + admin), saldo rekening/server agen berkurang (nominal + modal).
  const kasFisikDelta = preset.nominal + customerAdmin;
  const rekeningDelta = -(preset.nominal + preset.bankOrModalFee);
  return {
    netProfit,
    kasFisikDelta,
    rekeningDelta,
    totalPelangganBayar: preset.nominal + customerAdmin,
  };
}
