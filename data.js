/**
 * Mmoney Web (Desktop Edition) — Konstanta, Palet Warna & Data Awal
 * Sumber desain: Figma (nyoba-aja / Mmoney)
 */

const STORAGE_KEY = 'mmoney_web_state_v1';

const REAL_NOW = new Date();

function formatLocalDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function dateOffset(days) {
  const date = new Date(REAL_NOW.getFullYear(), REAL_NOW.getMonth(), REAL_NOW.getDate() + days);
  return formatLocalDate(date);
}

const TODAY_STR = formatLocalDate(REAL_NOW);
const CURRENT_MONTH_STR = TODAY_STR.slice(0, 7);

const PALETTE = [
  { key: 'mint', bg: 'var(--pastel-mint)', hex: '#dcefe6', bar: '#7ac7a8' },
  { key: 'yellow', bg: 'var(--pastel-yellow)', hex: '#f2e7b5', bar: '#e0c66c' },
  { key: 'blue', bg: 'var(--pastel-blue)', hex: '#cfe5f4', bar: '#7db6db' },
  { key: 'lavender', bg: 'var(--pastel-lavender)', hex: '#dcd7f7', bar: '#a79ae2' },
  { key: 'pink', bg: 'var(--pastel-pink)', hex: '#f2d9df', bar: '#df9aa9' }
];

const WALLET_ICONS = ['▣', '▤', '◆', '◎', '★'];

const DEFAULT_STATE = {
  theme: 'light',
  activeView: 'beranda',
  homeWalletFilter: 'all',
  calYear: REAL_NOW.getFullYear(),
  calMonth: REAL_NOW.getMonth(),
  calSelectedDay: REAL_NOW.getDate(),
  billFilter: 'all',
  statsType: 'expense',
  statsMonth: CURRENT_MONTH_STR,
  statsWallet: 'all',
  statsSearch: '',
  manageCatType: 'expense',
  wallets: [],
  categories: {
    expense: [
      { id: 'ce1', name: 'Makan & minuman', colorKey: 'mint' },
      { id: 'ce2', name: 'Transportasi', colorKey: 'blue' },
      { id: 'ce3', name: 'Belanja', colorKey: 'pink' },
      { id: 'ce4', name: 'Tagihan', colorKey: 'lavender' },
      { id: 'ce5', name: 'Hiburan', colorKey: 'yellow' },
      { id: 'ce6', name: 'Bioskop', colorKey: 'pink' }
    ],
    income: [
      { id: 'ci1', name: 'Gaji', colorKey: 'mint' },
      { id: 'ci2', name: 'Freelance', colorKey: 'blue' },
      { id: 'ci3', name: 'Bisnis', colorKey: 'yellow' },
      { id: 'ci4', name: 'Bonus', colorKey: 'lavender' },
      { id: 'ci5', name: 'Penjualan', colorKey: 'mint' },
      { id: 'ci6', name: 'Tabungan', colorKey: 'blue' }
    ]
  },
  transactions: [],
  bills: [],
  goals: []
};

const MONTH_NAMES = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DOW_SHORT = ['MIN', 'SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB'];
