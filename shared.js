// ============================================================
// FLEXBAR — shared.js
// Central data store & utilities used by ALL pages
// ============================================================

const FLEXBAR = {

  // ── Brand ──────────────────────────────────────────────
  brand: { name: 'FLEXBAR', version: '2.1.0', fee: 0.001 },

  // ── Live prices (simulated, updated via startLivePrices) ─
  prices: {
    BTC:  { price: 67432.18, change24h:  2.34, high: 68120, low: 65840, vol: 42318, mktCap: 1.32e12 },
    ETH:  { price:  3521.44, change24h:  1.87, high:  3640, low:  3410, vol: 18100, mktCap: 4.23e11 },
    BNB:  { price:   612.33, change24h: -0.54, high:   630, low:   601, vol:  2800, mktCap: 9.10e10 },
    SOL:  { price:   172.88, change24h:  4.12, high:   178, low:   164, vol:  5600, mktCap: 7.60e10 },
    XRP:  { price:     0.614, change24h: -1.23, high:   0.64, low: 0.60, vol:  3200, mktCap: 3.40e10 },
    ADA:  { price:     0.452, change24h:  0.88, high:  0.47, low:  0.44, vol:  1100, mktCap: 1.60e10 },
    DOGE: { price:     0.163, change24h:  3.45, high:  0.17, low:  0.15, vol:  2400, mktCap: 2.30e10 },
    DOT:  { price:     7.821, change24h: -2.11, high:   8.2, low:   7.6, vol:   800, mktCap: 1.00e10 },
    MATIC:{ price:     0.893, change24h:  1.56, high:  0.93, low:  0.87, vol:  1300, mktCap: 8.50e9  },
    LINK: { price:    14.723, change24h: -0.87, high:  15.2, low:  14.3, vol:   600, mktCap: 8.00e9  },
    AVAX: { price:    38.44,  change24h:  2.78, high:  39.8, low:  37.1, vol:  1900, mktCap: 1.56e10 },
    UNI:  { price:    10.21,  change24h: -1.44, high:  10.7, low:   9.9, vol:   500, mktCap: 7.70e9  },
    LTC:  { price:    84.33,  change24h:  0.62, high:  86.0, low:  82.5, vol:   900, mktCap: 6.20e9  },
    ATOM: { price:     9.14,  change24h: -0.33, high:   9.5, low:   8.9, vol:   400, mktCap: 3.60e9  },
    FIL:  { price:     5.22,  change24h:  1.10, high:   5.5, low:   5.0, vol:   300, mktCap: 2.40e9  },
    NEAR: { price:     6.88,  change24h:  3.20, high:   7.1, low:   6.6, vol:   700, mktCap: 7.10e9  },
  },

  // ── User session (simulated) ────────────────────────────
  user: {
    id: 'usr_4821xK',
    name: 'Ahmed Karim',
    email: 'ahmed@example.com',
    kycLevel: 2,
    joinDate: '2024-03-15',
    portfolio: {
      BTC:  { amount: 0.4821, avgBuy: 62000 },
      ETH:  { amount: 3.221,  avgBuy: 3200  },
      SOL:  { amount: 12.5,   avgBuy: 155   },
      USDT: { amount: 8420.33,avgBuy: 1     },
      BNB:  { amount: 2.1,    avgBuy: 580   },
    },
    openOrders: [
      { id:'ORD001', pair:'BTC/USDT', type:'Limit', side:'Buy',  price:65000, qty:0.05, filled:0,    time:'2026-05-17 09:14' },
      { id:'ORD002', pair:'ETH/USDT', type:'Limit', side:'Sell', price:3800,  qty:1.0,  filled:0,    time:'2026-05-17 10:22' },
      { id:'ORD003', pair:'SOL/USDT', type:'Limit', side:'Buy',  price:165,   qty:5,    filled:0.4,  time:'2026-05-17 11:05' },
    ],
    tradeHistory: [
      { id:'TRD001', pair:'BTC/USDT', side:'Buy',  price:62400,  qty:0.2,  total:12480,  fee:12.48,  time:'2026-05-15 14:33', status:'Filled' },
      { id:'TRD002', pair:'ETH/USDT', side:'Buy',  price:3200,   qty:1.5,  total:4800,   fee:4.80,   time:'2026-05-14 09:10', status:'Filled' },
      { id:'TRD003', pair:'SOL/USDT', side:'Sell', price:170,    qty:5,    total:850,    fee:0.85,   time:'2026-05-13 17:44', status:'Filled' },
      { id:'TRD004', pair:'BNB/USDT', side:'Buy',  price:580,    qty:2.1,  total:1218,   fee:1.22,   time:'2026-05-12 12:00', status:'Filled' },
    ],
    depositHistory: [
      { id:'DEP001', asset:'USDT', amount:5000,   network:'TRC20', txHash:'0xabc...123', time:'2026-05-10 08:00', status:'Confirmed' },
      { id:'DEP002', asset:'BTC',  amount:0.3,    network:'BTC',   txHash:'0xdef...456', time:'2026-04-28 14:30', status:'Confirmed' },
    ],
  },

  // ── Admin stats ─────────────────────────────────────────
  admin: {
    totalUsers: 84231,
    activeToday: 12488,
    volume24h: 2.41e9,
    revenue24h: 241000,
    pendingKYC: 142,
    pendingWithdrawals: 38,
    openTickets: 27,
    systemHealth: { api: 99.98, database: 99.95, ws: 99.91 },
    recentUsers: [
      { id:'usr_9921', name:'Sara Al-Mansouri', email:'sara@example.com', kyc:1, joined:'2026-05-17', status:'Active' },
      { id:'usr_9920', name:'Mohamed Khalid',   email:'mk@example.com',   kyc:2, joined:'2026-05-17', status:'Active' },
      { id:'usr_9919', name:'Layla Hassan',     email:'lh@example.com',   kyc:0, joined:'2026-05-16', status:'Pending' },
      { id:'usr_9918', name:'Omar Farouq',      email:'of@example.com',   kyc:2, joined:'2026-05-16', status:'Suspended' },
      { id:'usr_9917', name:'Fatima Al-Zahra',  email:'fz@example.com',   kyc:1, joined:'2026-05-15', status:'Active' },
    ],
    volumeChart: [1.8,2.1,1.9,2.4,2.2,2.6,2.41],
    revenueChart: [180,210,190,240,220,260,241],
    userGrowth:   [79000,80100,81200,82000,83000,83900,84231],
    days: ['الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'],
  },

  // ── Helpers ─────────────────────────────────────────────
  fmt: {
    price: (n, decimals = 2) => {
      if (n >= 1000) return Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      if (n >= 1)    return Number(n).toFixed(4);
      return Number(n).toFixed(6);
    },
    usd: (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    big: (n) => {
      if (n >= 1e12) return (n / 1e12).toFixed(2) + 'T';
      if (n >= 1e9)  return (n / 1e9).toFixed(2)  + 'B';
      if (n >= 1e6)  return (n / 1e6).toFixed(2)  + 'M';
      return Number(n).toLocaleString();
    },
    pct: (n) => (n >= 0 ? '+' : '') + Number(n).toFixed(2) + '%',
    pnl: (amount, avgBuy, currentPrice) => {
      const cost = amount * avgBuy;
      const val  = amount * currentPrice;
      return { pnl: val - cost, pct: ((val - cost) / cost) * 100, val };
    },
  },

  // ── Icon map ────────────────────────────────────────────
  icons: {
    BTC:'₿', ETH:'Ξ', BNB:'◈', SOL:'◎', XRP:'✦',
    ADA:'₳', DOGE:'Ð', DOT:'●', MATIC:'⬡', LINK:'⬡',
    AVAX:'▲', UNI:'⬟', LTC:'Ł', ATOM:'⚛', FIL:'⬡', NEAR:'◎',
    USDT:'₮', default:'◉',
  },

  // ── Portfolio total value ────────────────────────────────
  portfolioValue() {
    return Object.entries(this.user.portfolio).reduce((sum, [sym, pos]) => {
      const p = sym === 'USDT' ? 1 : (this.prices[sym]?.price || 0);
      return sum + pos.amount * p;
    }, 0);
  },

  // ── Start live price simulation ──────────────────────────
  _listeners: [],
  startLivePrices() {
    setInterval(() => {
      Object.keys(this.prices).forEach(sym => {
        const d = (Math.random() - 0.492) * this.prices[sym].price * 0.003;
        this.prices[sym].price = Math.max(0.001, this.prices[sym].price + d);
      });
      this._listeners.forEach(fn => fn(this.prices));
    }, 1500);
  },
  onPriceUpdate(fn) { this._listeners.push(fn); },

  // ── Nav active state ─────────────────────────────────────
  setActiveNav(page) {
    document.querySelectorAll('.nav-link').forEach(el => {
      el.classList.toggle('active', el.dataset.page === page);
    });
  },
};

// Auto-start live prices
FLEXBAR.startLivePrices();
