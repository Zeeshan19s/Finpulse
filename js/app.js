// ===== FINPULSE APP =====

// ===== TICKER =====
function initTicker() {
  const el = document.getElementById('ticker');
  if (!el) return;
  el.innerHTML = FP.ticker.map(t =>
    `<div class="ticker-item">
      <span class="ticker-sym">${t.sym}</span>
      <span class="ticker-val">${t.val}</span>
      <span class="ticker-chg ${t.up ? 'up' : 'down'}">${t.chg}</span>
    </div>`
  ).join('');
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.kpi-value[data-target]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    const isDecimal = target % 1 !== 0;

    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = target * ease;
      el.textContent = prefix + (isDecimal
        ? val.toFixed(target > 100 ? 2 : 2)
        : Math.floor(val).toLocaleString()
      ) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// ===== SIDEBAR TOGGLE =====
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ===== PORTFOLIO PAGE =====
function initPortfolioPage() {
  const el = document.getElementById('assetTableBody');
  if (!el) return;

  let sortCol = null, sortDir = 1;
  let filterType = 'all';

  function render() {
    let rows = [...FP.assets];
    if (filterType !== 'all') rows = rows.filter(a => a.type.toLowerCase() === filterType);
    if (sortCol) rows.sort((a, b) => (a[sortCol] > b[sortCol] ? sortDir : -sortDir));

    el.innerHTML = rows.map((a, i) => `
      <tr style="animation-delay:${i*0.04}s" class="slideUp">
        <td><div style="display:flex;align-items:center;gap:10px">
          <div class="holding-sym" style="width:32px;height:32px;font-size:10px;flex-shrink:0">${a.sym}</div>
          <div>
            <div style="font-weight:600;font-size:13px">${a.name}</div>
            <div style="font-size:11px;color:var(--text-secondary);font-family:var(--font-mono)">${a.sector}</div>
          </div>
        </div></td>
        <td><span class="tag ${a.type==='Stock'?'tag-blue':a.type==='Crypto'?'tag-gold':'tag-green'}">${a.type}</span></td>
        <td style="font-family:var(--font-mono)">${typeof a.qty === 'number' && a.qty < 10 ? a.qty.toFixed(2) : a.qty}</td>
        <td style="font-family:var(--font-mono)">$${a.price.toLocaleString()}</td>
        <td style="font-family:var(--font-mono)">$${a.cost.toLocaleString()}</td>
        <td style="font-family:var(--font-mono);font-weight:600">$${a.val.toLocaleString()}</td>
        <td><span class="${a.chg >= 0 ? 'tag tag-green' : 'tag tag-red'}">${a.chg >= 0 ? '+' : ''}${a.chg}%</span></td>
        <td><span class="${a.gain >= 0 ? 'tag tag-green' : 'tag tag-red'}">${a.gain >= 0 ? '+' : ''}${a.gain}%</span></td>
      </tr>`
    ).join('');
  }

  // Filter buttons
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterType = btn.dataset.filter;
      render();
    });
  });

  // Sort headers
  document.querySelectorAll('[data-sort]').forEach(th => {
    th.style.cursor = 'pointer';
    th.addEventListener('click', () => {
      if (sortCol === th.dataset.sort) sortDir *= -1;
      else { sortCol = th.dataset.sort; sortDir = 1; }
      document.querySelectorAll('[data-sort]').forEach(t => t.style.color = '');
      th.style.color = 'var(--accent-green)';
      render();
    });
  });

  render();
}

// ===== MARKET PAGE =====
function initMarketPage() {
  const grid = document.getElementById('marketGrid');
  if (!grid) return;

  grid.innerHTML = FP.markets.map((m, i) => `
    <div class="market-tile ${i === 0 ? 'selected' : ''}" onclick="selectMarket(this, '${m.sym}')" style="animation-delay:${i*0.06}s">
      <div class="mkt-name">${m.sym} — ${m.name}</div>
      <div class="mkt-price" style="font-family:var(--font-mono)">$${m.price.toLocaleString()}</div>
      <div class="mkt-chg ${m.chg >= 0 ? 'up' : 'down'}">${m.chg >= 0 ? '▲' : '▼'} ${Math.abs(m.chg)}%</div>
      <div style="display:flex;gap:14px;margin-top:10px;font-size:11px;font-family:var(--font-mono);color:var(--text-secondary)">
        <span>Vol: ${m.vol}</span>
        <span>MCap: ${m.mktcap}</span>
        ${m.pe ? `<span>P/E: ${m.pe}</span>` : ''}
      </div>
    </div>`
  ).join('');

  setTimeout(() => initMarketChart('SPY'), 100);
}

function selectMarket(el, sym) {
  document.querySelectorAll('.market-tile').forEach(t => t.classList.remove('selected'));
  el.classList.add('selected');
  initMarketChart(sym);
  const m = FP.markets.find(x => x.sym === sym);
  if (m) {
    const nameEl = document.getElementById('mktSelectedName');
    if (nameEl) nameEl.textContent = `${m.sym} — ${m.name}`;
    const priceEl = document.getElementById('mktSelectedPrice');
    if (priceEl) {
      priceEl.textContent = '$' + m.price.toLocaleString();
      priceEl.className = m.chg >= 0 ? 'mkt-price' : 'mkt-price down';
    }
    const chgEl = document.getElementById('mktSelectedChg');
    if (chgEl) {
      chgEl.textContent = (m.chg >= 0 ? '▲ +' : '▼ ') + m.chg + '%';
      chgEl.className = 'mkt-chg ' + (m.chg >= 0 ? 'up' : 'down');
    }
  }
}

// ===== TRANSACTIONS PAGE =====
function initTransactionsPage() {
  const el = document.getElementById('txList');
  if (!el) return;

  let activeFilter = 'all';

  function render() {
    let txs = FP.transactions;
    if (activeFilter !== 'all') txs = txs.filter(t => t.type === activeFilter);
    el.innerHTML = txs.map((t, i) => `
      <div class="tx-row" style="animation-delay:${i*0.05}s">
        <div class="tx-icon ${t.type}">${t.type === 'buy' ? '↑' : t.type === 'sell' ? '↓' : '◆'}</div>
        <div class="tx-details">
          <div class="tx-name">${t.sym} — ${t.name}</div>
          <div class="tx-date">${t.date} · <span class="tx-type" style="text-transform:uppercase;font-weight:600">${t.type}</span></div>
          <div style="font-size:11px;color:var(--text-secondary);font-family:var(--font-mono);margin-top:2px">${t.shares}</div>
        </div>
        <div class="tx-amount ${t.type}">${t.amount}</div>
      </div>`
    ).join('');
  }

  document.querySelectorAll('[data-tx-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-tx-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.txFilter;
      render();
    });
  });

  render();
}

// ===== ANALYTICS PAGE =====
function initAnalyticsPage() {
  const el = document.getElementById('analyticsStats');
  if (!el) return;
  const s = FP.analyticsStats;
  const items = [
    ['YTD Return', s.ytdReturn, 'green'],
    ['Annual Return', s.annualReturn, 'green'],
    ['Max Drawdown', s.maxDrawdown, 'red'],
    ['Portfolio Beta', s.beta, 'blue'],
    ['Sharpe Ratio', s.sharpe, 'green'],
    ['Sortino Ratio', s.sortino, 'green'],
    ['Alpha', s.alpha, 'green'],
    ['Volatility', s.volatility, 'red'],
    ['Win Rate', s.winRate, 'green'],
    ['Avg Win', s.avgWin, 'green'],
    ['Avg Loss', s.avgLoss, 'red'],
    ['Calmar Ratio', s.calmar, 'green'],
  ];
  el.innerHTML = items.map(([label, val, clr], i) => `
    <div class="stat-box" style="animation:slideUp 0.4s ease ${i*0.04}s both">
      <div class="stat-box-label">${label}</div>
      <div class="stat-box-val" style="color:var(--accent-${clr})">${val}</div>
    </div>`
  ).join('');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initTicker();
  initSparklines();
  initPerfChart('1M');
  initAllocChart();
  initBarChart();
  initRadarChart();
  initHoldingsList();
  animateCounters();

  // Page-specific
  initPortfolioPage();
  initMarketPage();
  initTransactionsPage();
  initAnalyticsPage();
  initAnalyticsCharts();
});
