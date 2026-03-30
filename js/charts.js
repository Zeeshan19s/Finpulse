// ===== FINPULSE CHARTS =====
Chart.defaults.color = '#8896B3';
Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';
Chart.defaults.font.family = "'DM Mono', monospace";

let perfChartInst = null;

// ===== SPARKLINES =====
function initSparklines() {
  if (!document.getElementById('spark1')) return;
  const sd = FP.sparkData();

  function sparkCfg(id, data, color) {
    const el = document.getElementById(id);
    if (!el) return;
    el.parentElement.style.position = 'relative';
    el.parentElement.style.height = '44px';
    el.style.position = 'absolute';
    el.style.inset = '0';
    new Chart(el, {
      type: 'line',
      data: {
        labels: data.map((_, i) => i),
        datasets: [{
          data, borderColor: color, borderWidth: 1.5,
          fill: true,
          backgroundColor: ctx => {
            const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 44);
            g.addColorStop(0, color + '40');
            g.addColorStop(1, color + '00');
            return g;
          },
          tension: 0.45, pointRadius: 0
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        animation: { duration: 1200 },
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } },
      }
    });
  }

  sparkCfg('spark1', sd.s1, '#00FFB2');
  sparkCfg('spark2', sd.s2, '#4D9FFF');
  sparkCfg('spark3', sd.s3, '#FF6B6B');
  sparkCfg('spark4', sd.s4, '#FFD700');
}

// ===== PERFORMANCE CHART =====
function initPerfChart(period) {
  period = period || '1M';
  const el = document.getElementById('perfChart');
  if (!el) return;
  const d = FP.perf[period];
  if (perfChartInst) perfChartInst.destroy();

  perfChartInst = new Chart(el, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'Portfolio', data: d.portfolio,
          borderColor: '#00FFB2', borderWidth: 2, fill: true,
          backgroundColor: ctx => {
            const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 260);
            g.addColorStop(0, 'rgba(0,255,178,0.2)');
            g.addColorStop(1, 'rgba(0,255,178,0.01)');
            return g;
          },
          tension: 0.42, pointRadius: 0, pointHoverRadius: 5, pointHoverBackgroundColor: '#00FFB2',
        },
        {
          label: 'S&P 500', data: d.benchmark,
          borderColor: '#4D9FFF', borderWidth: 1.5, borderDash: [5, 4],
          fill: false, tension: 0.42, pointRadius: 0, pointHoverRadius: 4, pointHoverBackgroundColor: '#4D9FFF',
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 700, easing: 'easeInOutQuart' },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 24, boxHeight: 2, padding: 16, color: '#8896B3', font: { size: 11 } } },
        tooltip: {
          backgroundColor: '#111620', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
          padding: 12, titleFont: { size: 11 }, bodyFont: { size: 13, family: "'DM Mono',monospace" },
          callbacks: { label: c => ` ${c.dataset.label}: $${c.parsed.y.toLocaleString()}` }
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { maxTicksLimit: 8, color: '#4A5568', font: { size: 10 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4A5568', font: { size: 10 }, callback: v => '$' + (v / 1000).toFixed(0) + 'K' } }
      }
    }
  });
}

function switchPerf(btn, period) {
  document.querySelectorAll('.chart-controls .pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  initPerfChart(period);
}

// ===== ALLOCATION DONUT =====
function initAllocChart() {
  const el = document.getElementById('allocChart');
  if (!el) return;
  const d = FP.allocation;
  new Chart(el, {
    type: 'doughnut',
    data: { labels: d.labels, datasets: [{ data: d.data, backgroundColor: d.colors, borderWidth: 0, hoverOffset: 8 }] },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '70%',
      animation: { animateRotate: true, duration: 1000 },
      plugins: {
        legend: { display: false },
        tooltip: { backgroundColor: '#111620', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, callbacks: { label: c => ` ${c.label}: ${c.parsed}%` } }
      }
    }
  });
  const legend = document.getElementById('allocLegend');
  if (legend) {
    legend.innerHTML = d.labels.map((l, i) =>
      `<div class="alloc-item"><div class="alloc-dot" style="background:${d.colors[i]}"></div>${l} <span style="color:#fff;margin-left:2px">${d.data[i]}%</span></div>`
    ).join('');
  }
}

// ===== BAR CHART =====
function initBarChart() {
  const el = document.getElementById('barChart');
  if (!el) return;
  const d = FP.monthly;
  new Chart(el, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [
        { label: 'Portfolio', data: d.portfolio, backgroundColor: d.portfolio.map(v => v >= 0 ? 'rgba(0,255,178,0.7)' : 'rgba(255,107,107,0.7)'), borderRadius: 4, borderSkipped: false },
        { label: 'Benchmark', data: d.benchmark, backgroundColor: 'rgba(77,159,255,0.3)', borderRadius: 4, borderSkipped: false }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 900, delay: ctx => ctx.dataIndex * 40 },
      plugins: {
        legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, padding: 12, color: '#8896B3', font: { size: 10 } } },
        tooltip: { backgroundColor: '#111620', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, callbacks: { label: c => ` ${c.dataset.label}: ${c.parsed.y > 0 ? '+' : ''}${c.parsed.y}%` } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#4A5568', font: { size: 10 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4A5568', font: { size: 10 }, callback: v => v + '%' } }
      }
    }
  });
}

// ===== RADAR CHART =====
function initRadarChart() {
  const el = document.getElementById('radarChart');
  if (!el) return;
  const d = FP.radar;
  new Chart(el, {
    type: 'radar',
    data: {
      labels: d.labels,
      datasets: [
        { label: 'Portfolio', data: d.portfolio, borderColor: '#00FFB2', backgroundColor: 'rgba(0,255,178,0.12)', borderWidth: 2, pointBackgroundColor: '#00FFB2', pointRadius: 4 },
        { label: 'Benchmark', data: d.benchmark, borderColor: '#4D9FFF', backgroundColor: 'rgba(77,159,255,0.08)', borderWidth: 1.5, pointBackgroundColor: '#4D9FFF', pointRadius: 3, borderDash: [4, 3] }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false, animation: { duration: 1000 },
      plugins: {
        legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, padding: 12, color: '#8896B3', font: { size: 10 } } }
      },
      scales: {
        r: {
          min: 0, max: 100,
          grid: { color: 'rgba(255,255,255,0.06)' }, angleLines: { color: 'rgba(255,255,255,0.06)' },
          ticks: { display: false },
          pointLabels: { color: '#8896B3', font: { size: 10, family: "'DM Mono',monospace" } }
        }
      }
    }
  });
}

// ===== HOLDINGS LIST =====
function initHoldingsList() {
  const el = document.getElementById('holdingsList');
  if (!el) return;
  el.innerHTML = FP.holdings.map((h, i) => `
    <div class="holding-row" style="animation-delay:${i * 0.08}s">
      <div class="holding-sym">${h.sym}</div>
      <div class="holding-info">
        <div class="holding-name">${h.name}</div>
        <div class="holding-meta">${h.qty}</div>
        <div class="holding-bar"><div class="holding-fill" style="width:0%" data-w="${h.weight}"></div></div>
      </div>
      <div class="holding-val">
        <div class="holding-price">${h.price}</div>
        <div class="holding-chg ${h.up ? 'up' : 'down'}">${h.chg}</div>
      </div>
    </div>
  `).join('');
  setTimeout(() => {
    document.querySelectorAll('.holding-fill').forEach(b => { b.style.width = b.dataset.w + '%'; });
  }, 300);
}

// ===== MARKET PAGE CHART =====
function initMarketChart(sym) {
  const el = document.getElementById('marketMainChart');
  if (!el) return;
  if (window._mktChart) window._mktChart.destroy();
  const seed = sym.charCodeAt(0);
  const prices = Array.from({ length: 30 }, (_, i) =>
    400 + Math.sin(i * 0.4 + seed) * 30 + i * 4 + Math.random() * 10
  );
  window._mktChart = new Chart(el, {
    type: 'line',
    data: {
      labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`),
      datasets: [{
        data: prices, borderColor: '#00FFB2', borderWidth: 2,
        fill: true, tension: 0.4,
        backgroundColor: ctx => {
          const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 260);
          g.addColorStop(0, 'rgba(0,255,178,0.2)');
          g.addColorStop(1, 'rgba(0,255,178,0.01)');
          return g;
        },
        pointRadius: 0, pointHoverRadius: 5, pointHoverBackgroundColor: '#00FFB2',
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, animation: { duration: 600 },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: { backgroundColor: '#111620', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, callbacks: { label: c => ` $${c.parsed.y.toFixed(2)}` } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { maxTicksLimit: 6, color: '#4A5568', font: { size: 10 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4A5568', font: { size: 10 }, callback: v => '$' + v.toFixed(0) } }
      }
    }
  });
}

// ===== ANALYTICS CHARTS =====
function initAnalyticsCharts() {
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

  const cumEl = document.getElementById('cumReturnChart');
  if (cumEl) {
    const portCum =  [4.2, 6.4, 2.8, 8.7, 10.7, 8.4, 11.9, 14.7, 20.1, 24.5, 29.5, 34.8];
    const benchCum = [3.1, 4.7, 1.9, 6.2,  7.5, 5.6,  8.1, 10.2, 14.2, 17.4, 21.2, 25.5];
    new Chart(cumEl, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          { label: 'Portfolio', data: portCum, borderColor: '#00FFB2', borderWidth: 2, fill: true,
            backgroundColor: ctx => { const g = ctx.chart.ctx.createLinearGradient(0,0,0,220); g.addColorStop(0,'rgba(0,255,178,0.18)'); g.addColorStop(1,'rgba(0,255,178,0)'); return g; },
            tension: 0.45, pointRadius: 0, pointHoverRadius: 5, pointHoverBackgroundColor: '#00FFB2' },
          { label: 'S&P 500', data: benchCum, borderColor: '#4D9FFF', borderWidth: 1.5, borderDash: [4,3], fill: false, tension: 0.45, pointRadius: 0 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, animation: { duration: 900 },
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 2, color: '#8896B3', font: { size: 10 } } },
          tooltip: { backgroundColor: '#111620', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, callbacks: { label: c => ` ${c.dataset.label}: ${c.parsed.y > 0?'+':''}${c.parsed.y}%` } }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#4A5568', font: { size: 10 } } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4A5568', font: { size: 10 }, callback: v => v + '%' } }
        }
      }
    });
  }

  const volEl = document.getElementById('volChart');
  if (volEl) {
    const vol = [11.2, 10.8, 14.4, 12.1, 11.6, 15.2, 13.4, 12.8, 10.2, 11.8, 12.6, 14.2];
    new Chart(volEl, {
      type: 'bar',
      data: { labels: months, datasets: [{ label: 'Volatility', data: vol, backgroundColor: vol.map(v => v > 13 ? 'rgba(255,107,107,0.6)' : 'rgba(77,159,255,0.6)'), borderRadius: 4, borderSkipped: false }] },
      options: {
        responsive: true, maintainAspectRatio: false, animation: { duration: 800, delay: c => c.dataIndex * 50 },
        plugins: { legend: { display: false }, tooltip: { backgroundColor: '#111620', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, callbacks: { label: c => ` Volatility: ${c.parsed.y}%` } } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#4A5568', font: { size: 10 } } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4A5568', font: { size: 10 }, callback: v => v + '%' } }
        }
      }
    });
  }

  const ddEl = document.getElementById('drawdownChart');
  if (ddEl) {
    const dd = [0, -0.8, -3.4, -1.2, -0.4, -2.8, -1.6, -0.9, -0.2, -0.8, -0.3, -0.1];
    new Chart(ddEl, {
      type: 'line',
      data: { labels: months, datasets: [{ label: 'Drawdown', data: dd, borderColor: '#FF6B6B', borderWidth: 2, fill: true, backgroundColor: 'rgba(255,107,107,0.1)', tension: 0.4, pointRadius: 0, pointHoverRadius: 5, pointHoverBackgroundColor: '#FF6B6B' }] },
      options: {
        responsive: true, maintainAspectRatio: false, animation: { duration: 800 },
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false }, tooltip: { backgroundColor: '#111620', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, callbacks: { label: c => ` Drawdown: ${c.parsed.y}%` } } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#4A5568', font: { size: 10 } } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4A5568', font: { size: 10 }, callback: v => v + '%' } }
        }
      }
    });
  }
}
