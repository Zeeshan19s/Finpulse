// ===== FINPULSE DATA =====
const FP = {
  ticker: [
    { sym: 'SPY', val: '519.42', chg: '+1.12%', up: true },
    { sym: 'AAPL', val: '214.80', chg: '+0.88%', up: true },
    { sym: 'TSLA', val: '187.32', chg: '-1.45%', up: false },
    { sym: 'NVDA', val: '890.14', chg: '+2.31%', up: true },
    { sym: 'BTC', val: '67,420', chg: '+3.14%', up: true },
  ],

  perf: {
    '1M': {
      labels: Array.from({length:22},(_,i)=>`Mar ${i+1}`),
      portfolio: [281200,282400,280900,284100,283600,285200,284800,286400,285100,287300,286900,288100,287400,289000,288500,290200,289700,291300,290800,292400,291900,284750],
      benchmark: [279000,280100,279400,281200,280800,282100,281700,283200,282600,284100,283800,284900,284200,285700,285300,286800,286200,287600,287100,288500,288000,283400],
    },
    '3M': {
      labels: ['Jan','Feb','Mar'].flatMap(m=>['1','8','15','22'].map(d=>`${m} ${d}`)),
      portfolio: [265000,268000,270500,274000,275000,277000,279000,281000,282000,283500,284200,284750],
      benchmark: [263000,265500,267000,270000,271000,273000,275000,277500,279000,280200,281000,282000],
    },
    '6M': {
      labels: ['Oct','Nov','Dec','Jan','Feb','Mar'].flatMap(m=>[`${m} 1`,`${m} 15`]),
      portfolio: [245000,249000,252000,256000,259000,263000,266000,270000,274000,278000,281000,284750],
      benchmark: [243000,246500,249000,252500,255000,258500,261000,264500,268000,272000,275000,278000],
    },
    '1Y': {
      labels: ['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'],
      portfolio: [220000,225000,218000,230000,234000,228000,235000,241000,252000,261000,272000,284750],
      benchmark: [218000,222000,216000,228000,231000,225000,232000,238000,248000,257000,267000,279000],
    },
  },

  allocation: {
    labels: ['US Equities','International','Fixed Income','Crypto','Commodities','Cash'],
    data: [38, 22, 18, 12, 6, 4],
    colors: ['#4D9FFF','#00FFB2','#FFD700','#FF6B6B','#C084FC','#8896B3'],
  },

  monthly: {
    labels: ['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'],
    portfolio: [4.2, 2.1, -3.4, 5.6, 1.8, -2.1, 3.2, 2.5, 4.8, 3.6, 4.1, 4.7],
    benchmark: [3.1, 1.5, -2.8, 4.2, 1.2, -1.8, 2.4, 1.9, 3.6, 2.8, 3.2, 3.5],
  },

  radar: {
    labels: ['Technology','Healthcare','Finance','Energy','Consumer','Real Estate','Utilities'],
    portfolio: [85, 60, 70, 45, 65, 30, 25],
    benchmark: [60, 55, 60, 50, 55, 45, 40],
  },

  holdings: [
    { sym: 'AAPL', name: 'Apple Inc.', qty: '42 shares', price: '$214.80', chg: '+0.88%', up: true, weight: 14 },
    { sym: 'NVDA', name: 'NVIDIA Corp.', qty: '18 shares', price: '$890.14', chg: '+2.31%', up: true, weight: 12 },
    { sym: 'MSFT', name: 'Microsoft', qty: '38 shares', price: '$420.30', chg: '+0.54%', up: true, weight: 11 },
    { sym: 'BTC', name: 'Bitcoin', qty: '0.42 BTC', price: '$67,420', chg: '+3.14%', up: true, weight: 9 },
    { sym: 'AMZN', name: 'Amazon', qty: '22 shares', price: '$185.60', chg: '-0.32%', up: false, weight: 8 },
  ],

  assets: [
    { sym:'AAPL', name:'Apple Inc.', type:'Stock', qty:42, price:214.80, cost:180.20, val:9021.60, chg:0.88, gain:12.0, sector:'Technology' },
    { sym:'NVDA', name:'NVIDIA Corp.', type:'Stock', qty:18, price:890.14, cost:620.00, val:16022.52, chg:2.31, gain:43.5, sector:'Technology' },
    { sym:'MSFT', name:'Microsoft', type:'Stock', qty:38, price:420.30, cost:380.00, val:15971.40, chg:0.54, gain:10.6, sector:'Technology' },
    { sym:'AMZN', name:'Amazon', type:'Stock', qty:22, price:185.60, cost:170.00, val:4083.20, chg:-0.32, gain:9.2, sector:'Consumer' },
    { sym:'JNJ',  name:'Johnson & Johnson', type:'Stock', qty:60, price:162.40, cost:155.00, val:9744.00, chg:0.21, gain:4.8, sector:'Healthcare' },
    { sym:'BTC',  name:'Bitcoin', qty:0.42, type:'Crypto', price:67420, cost:52000, val:28316.40, chg:3.14, gain:29.7, sector:'Crypto' },
    { sym:'ETH',  name:'Ethereum', type:'Crypto', qty:3.2, price:3480, cost:2800, val:11136.00, chg:1.82, gain:24.3, sector:'Crypto' },
    { sym:'AGG',  name:'US Bond ETF', type:'ETF', qty:200, price:98.20, cost:100.00, val:19640.00, chg:-0.14, gain:-1.8, sector:'Fixed Income' },
    { sym:'GLD',  name:'Gold ETF', type:'ETF', qty:80, price:186.40, cost:172.00, val:14912.00, chg:0.62, gain:8.4, sector:'Commodities' },
    { sym:'VEA',  name:'Intl Equity ETF', type:'ETF', qty:300, price:52.80, cost:49.00, val:15840.00, chg:0.45, gain:7.8, sector:'International' },
  ],

  markets: [
    { sym:'SPY', name:'S&P 500 ETF', price:519.42, chg:1.12, vol:'84.2M', mktcap:'477B', pe:22.4 },
    { sym:'QQQ', name:'Nasdaq 100', price:441.28, chg:1.86, vol:'52.1M', mktcap:'220B', pe:28.1 },
    { sym:'IWM', name:'Russell 2000', price:208.64, chg:0.44, vol:'31.4M', mktcap:'89B', pe:18.2 },
    { sym:'DIA', name:'Dow Jones', price:393.81, chg:0.72, vol:'22.8M', mktcap:'352B', pe:20.1 },
    { sym:'GLD', name:'Gold', price:186.40, chg:0.62, vol:'12.6M', mktcap:'62B', pe:null },
    { sym:'BTC', name:'Bitcoin', price:67420, chg:3.14, vol:'28.4B', mktcap:'1.32T', pe:null },
  ],

  transactions: [
    { type:'buy',  sym:'NVDA', name:'NVIDIA Corp.', date:'Mar 28, 2026', shares:'5 shares @ $880.00', amount:'+$4,400.00' },
    { type:'sell', sym:'TSLA', name:'Tesla Inc.', date:'Mar 25, 2026', shares:'10 shares @ $192.40', amount:'-$1,924.00' },
    { type:'div',  sym:'JNJ',  name:'Dividend — J&J', date:'Mar 20, 2026', shares:'Q1 2026 dividend', amount:'+$183.60' },
    { type:'buy',  sym:'BTC',  name:'Bitcoin', date:'Mar 18, 2026', shares:'0.05 BTC @ $65,200', amount:'+$3,260.00' },
    { type:'buy',  sym:'AGG',  name:'US Bond ETF', date:'Mar 14, 2026', shares:'50 shares @ $98.00', amount:'+$4,900.00' },
    { type:'sell', sym:'AAPL', name:'Apple Inc.', date:'Mar 10, 2026', shares:'8 shares @ $210.00', amount:'-$1,680.00' },
    { type:'div',  sym:'AGG',  name:'Dividend — AGG', date:'Mar 5, 2026', shares:'Monthly interest', amount:'+$92.14' },
    { type:'buy',  sym:'MSFT', name:'Microsoft', date:'Mar 2, 2026', shares:'12 shares @ $415.00', amount:'+$4,980.00' },
    { type:'sell', sym:'GLD',  name:'Gold ETF', date:'Feb 28, 2026', shares:'20 shares @ $183.00', amount:'-$3,660.00' },
    { type:'buy',  sym:'VEA',  name:'Intl Equity ETF', date:'Feb 24, 2026', shares:'100 shares @ $51.50', amount:'+$5,150.00' },
    { type:'div',  sym:'JNJ',  name:'Dividend — J&J', date:'Feb 20, 2026', shares:'Quarterly dividend', amount:'+$183.60' },
    { type:'buy',  sym:'ETH',  name:'Ethereum', date:'Feb 15, 2026', shares:'0.8 ETH @ $3,200', amount:'+$2,560.00' },
  ],

  analyticsStats: {
    ytdReturn: '+12.4%', annualReturn: '+18.7%', maxDrawdown: '-8.2%', beta: '0.84',
    sharpe: '2.34', sortino: '3.12', alpha: '+5.8%', volatility: '14.2%',
    winRate: '68%', avgWin: '+4.2%', avgLoss: '-1.8%', calmar: '2.28',
  },

  sparkData: () => ({
    s1: Array.from({length:12}, (_, i) => 270000 + Math.sin(i/2) * 8000 + i * 1200),
    s2: Array.from({length:12}, () => (Math.random() - 0.3) * 800 + 3000),
    s3: Array.from({length:12}, () => 16 + Math.random() * 6),
    s4: Array.from({length:12}, () => 2 + Math.random() * 0.8),
  }),
};
