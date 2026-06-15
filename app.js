/* =====================================================
   Delhi NCR Bus Tracker — app.js
   ===================================================== */

'use strict';

// ─── BUS DATA ────────────────────────────────────────
const BUS_DATA = [
  {
    id: 1,
    number: 'Route 510',
    shortNum: '510',
    type: 'dtc',
    badgeCls: 'badge-red',
    name: 'New Delhi Rly Stn — Dwarka Sec 21',
    busType: 'DTC Low Floor AC',
    stops: [
      'New Delhi Railway Stn','Connaught Place','Patel Chowk','INA Colony',
      'AIIMS','Safdarjung Hospital','R K Puram','Munirka','Vasant Vihar',
      'Dwarka Mor','Dwarka Sec 10','Dwarka Sec 21'
    ],
    currentStop: 4,
    distance: '14 km',
    frequency: 'Every 8 min',
    fleet: 22,
    nextBusMins: [2, 10, 18, 26],
    stats: { ontime: 91, speed: '28 km/h', stops: 12 }
  },
  {
    id: 2,
    number: 'Route 181',
    shortNum: '181',
    type: 'dtc',
    badgeCls: 'badge-red',
    name: 'ISBT Kashmere Gate — Badarpur Border',
    busType: 'DTC CNG Standard',
    stops: [
      'ISBT Kashmere Gate','Red Fort','Lal Qila','Jama Masjid','Delhi Gate',
      'Daryaganj','ITO','Pragati Maidan','Khan Market','Lajpat Nagar',
      'Nehru Place','Sarita Vihar','Badarpur Border'
    ],
    currentStop: 6,
    distance: '18 km',
    frequency: 'Every 5 min',
    fleet: 31,
    nextBusMins: [5, 10, 18, 26],
    stats: { ontime: 87, speed: '22 km/h', stops: 13 }
  },
  {
    id: 3,
    number: 'Route 854',
    shortNum: '854',
    type: 'cluster',
    badgeCls: 'badge-blue',
    name: 'Anand Vihar ISBT — Gurugram Bus Stand',
    busType: 'Cluster Midi AC',
    stops: [
      'Anand Vihar ISBT','Akshardham','Pragati Maidan','India Gate',
      'Dhaula Kuan','Shankar Vihar','Udyog Vihar','Huda City Centre',
      'DLF Phase 4','Gurugram Bus Stand'
    ],
    currentStop: 2,
    distance: '32 km',
    frequency: 'Every 12 min',
    fleet: 18,
    nextBusMins: [1, 12, 25, 38],
    stats: { ontime: 83, speed: '35 km/h', stops: 10 }
  },
  {
    id: 4,
    number: 'Route 302',
    shortNum: '302',
    type: 'dtc',
    badgeCls: 'badge-red',
    name: 'Shahdara Bus Terminal — Naraina Village',
    busType: 'DTC Low Floor',
    stops: [
      'Shahdara Bus Terminal','Vivek Vihar','Welcome','Yamuna Vihar',
      'Bhajan Pura','Jaffrabad','Seelampur','Shastri Park',
      'Kashmere Gate','Civil Lines','Rajpur Road','Majnu Ka Tila',
      'GTB Nagar','Model Town','Azadpur','Wazirpur','Shivaji Place','Naraina Village'
    ],
    currentStop: 9,
    distance: '24 km',
    frequency: 'Every 7 min',
    fleet: 28,
    nextBusMins: [3, 9, 14, 20],
    stats: { ontime: 89, speed: '19 km/h', stops: 18 }
  },
  {
    id: 5,
    number: 'Route H11',
    shortNum: 'H11',
    type: 'state',
    badgeCls: 'badge-plum',
    name: 'Ambedkar Bus Stand Faridabad — ISBT Delhi',
    busType: 'Haryana Roadways Express',
    stops: [
      'Ambedkar Bus Stand Faridabad','NIT Faridabad','NHPC Colony',
      'Badarpur Metro','Sarita Vihar','Okhla','Ashram',
      'Lajpat Nagar','Moolchand','Andrews Ganj','ISBT Delhi'
    ],
    currentStop: 3,
    distance: '27 km',
    frequency: 'Every 15 min',
    fleet: 14,
    nextBusMins: [7, 22, 37, 52],
    stats: { ontime: 78, speed: '42 km/h', stops: 11 }
  },
  {
    id: 6,
    number: 'Route UP-55',
    shortNum: 'UP55',
    type: 'state',
    badgeCls: 'badge-plum',
    name: 'Noida Sec 62 — Anand Vihar ISBT',
    busType: 'UP Roadways Ordinary',
    stops: [
      'Noida Sec 62','Noida Sec 52','Noida Sec 18','Botanical Garden',
      'Noida City Centre','Sector 15','Sector 16A','Kalindi Kunj',
      'Mayur Vihar Ph 1','New Ashok Nagar','Anand Vihar ISBT'
    ],
    currentStop: 5,
    distance: '21 km',
    frequency: 'Every 10 min',
    fleet: 20,
    nextBusMins: [4, 14, 24, 35],
    stats: { ontime: 82, speed: '30 km/h', stops: 11 }
  },
  {
    id: 7,
    number: 'Route 764',
    shortNum: '764',
    type: 'cluster',
    badgeCls: 'badge-blue',
    name: 'Ambedkar Nagar — Rohtak Road Terminal',
    busType: 'Cluster Standard AC',
    stops: [
      'Ambedkar Nagar','Palam','Dwarka Sec 7','Uttam Nagar',
      'Tilak Nagar','Subhash Nagar','Rajouri Garden','Ramesh Nagar',
      'Patel Nagar','Karol Bagh','Rajendra Place','Pusa Road','Rohtak Road Terminal'
    ],
    currentStop: 7,
    distance: '22 km',
    frequency: 'Every 9 min',
    fleet: 24,
    nextBusMins: [6, 13, 21, 30],
    stats: { ontime: 85, speed: '25 km/h', stops: 13 }
  },
  {
    id: 8,
    number: 'Route 423',
    shortNum: '423',
    type: 'dtc',
    badgeCls: 'badge-red',
    name: 'Mehrauli Terminal — Jahangirpuri',
    busType: 'DTC Low Floor',
    stops: [
      'Mehrauli Terminus','Qutub Minar','Saket','Hauz Khas',
      'Green Park','Yusuf Sarai','Lodi Colony','Safdarjung Hospital',
      'Laxmi Bai Nagar','Moti Bagh','Shankar Vihar',
      'Naraina','Punjabi Bagh','Jahangirpuri'
    ],
    currentStop: 10,
    distance: '28 km',
    frequency: 'Every 6 min',
    fleet: 35,
    nextBusMins: [2, 8, 16, 24],
    stats: { ontime: 88, speed: '21 km/h', stops: 14 }
  }
];

// ─── STATE ────────────────────────────────────────────
let currentFilter = 'all';
let currentSearch  = '';
let activeBusId    = null;
let activeModalTab = 'route';
let countdowns     = {}; // busId → current countdown mins for first bus
let countdownTimer = null;

// ─── SPLASH ───────────────────────────────────────────
window.enterApp = function () {
  const splash = document.getElementById('splash');
  const app    = document.getElementById('appWrapper');
  splash.classList.add('exiting');
  setTimeout(() => {
    splash.style.display = 'none';
    app.style.display = 'block';
  }, 580);
};

// ─── INIT ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderList();
  startClock();
  startCountdownTick();
});

// ─── CLOCK ───────────────────────────────────────────
function startClock() {
  const updateClock = () => {
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
    const el = document.getElementById('clockTime');
    if (el) el.textContent = now;
  };
  updateClock();
  setInterval(updateClock, 1000);
}

// ─── COUNTDOWN TICK ──────────────────────────────────
function startCountdownTick() {
  // Simulate arrival countdowns ticking every 30 seconds
  countdownTimer = setInterval(() => {
    let changed = false;
    for (const id in countdowns) {
      if (countdowns[id] > 0) {
        countdowns[id]--;
        changed = true;
      }
    }
    if (changed) {
      updateArrivalTags();
      if (activeBusId && activeModalTab === 'arrivals') {
        renderModalBody();
      }
    }
  }, 30000);
}

function getNextMins(bus) {
  return countdowns[bus.id] !== undefined ? countdowns[bus.id] : bus.nextBusMins[0];
}

// ─── ARRIVAL TAG ─────────────────────────────────────
function arrivalTagHTML(mins) {
  if (mins <= 0) return `<span class="arrival-tag arr-arriving">🚨 Arriving now</span>`;
  if (mins <= 2)  return `<span class="arrival-tag arr-arriving">🔴 ${mins} min</span>`;
  if (mins <= 5)  return `<span class="arrival-tag arr-soon">🟡 ${mins} min</span>`;
  if (mins <= 15) return `<span class="arrival-tag arr-mid">🔵 ${mins} min</span>`;
  return            `<span class="arrival-tag arr-later">🟣 ${mins} min</span>`;
}

function updateArrivalTags() {
  for (const id in countdowns) {
    const el = document.getElementById(`arr-tag-${id}`);
    if (el) el.outerHTML = `<span id="arr-tag-${id}">${arrivalTagHTML(Math.max(0, countdowns[id]))}</span>`;
  }
  // Refresh all cards' arrival tags
  getFiltered().forEach(bus => {
    const el = document.getElementById(`arr-tag-${bus.id}`);
    if (el) {
      const mins = getNextMins(bus);
      el.innerHTML = arrivalTagHTML(Math.max(0, mins));
      el.className = ''; // replaced via innerHTML wrapper
    }
  });
}

// ─── FILTERING ────────────────────────────────────────
function getFiltered() {
  const q = currentSearch.toLowerCase().trim();
  return BUS_DATA.filter(bus => {
    const matchType = currentFilter === 'all' || bus.type === currentFilter;
    const matchSearch = !q
      || bus.shortNum.toLowerCase().includes(q)
      || bus.name.toLowerCase().includes(q)
      || bus.stops.some(s => s.toLowerCase().includes(q))
      || bus.busType.toLowerCase().includes(q);
    return matchType && matchSearch;
  });
}

window.setFilter = function (f, btn) {
  currentFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderList();
};

window.filterBuses = function () {
  const input = document.getElementById('searchInput');
  currentSearch = input.value;
  const clearBtn = document.getElementById('clearBtn');
  if (clearBtn) clearBtn.style.display = currentSearch ? 'flex' : 'none';
  renderList();
};

window.clearSearch = function () {
  const input = document.getElementById('searchInput');
  input.value = '';
  currentSearch = '';
  const clearBtn = document.getElementById('clearBtn');
  if (clearBtn) clearBtn.style.display = 'none';
  renderList();
};

// ─── RENDER LIST ─────────────────────────────────────
function renderList() {
  const list    = document.getElementById('busList');
  const empty   = document.getElementById('emptyState');
  const countEl = document.getElementById('totalCount');
  const filtered = getFiltered();

  if (countEl) countEl.textContent = filtered.length;

  if (!filtered.length) {
    list.innerHTML = '';
    list.style.display = 'none';
    empty.style.display = 'block';
    return;
  }

  list.style.display = 'grid';
  empty.style.display = 'none';
  list.innerHTML = filtered.map(renderCard).join('');
}

function renderCard(bus) {
  const mins = getNextMins(bus);
  const firstStop = bus.stops[0];
  const lastStop  = bus.stops[bus.stops.length - 1];

  return `
<article class="bus-card type-${bus.type}" role="listitem">
  <div class="bus-card-top">
    <div class="bus-header">
      <div class="bus-left">
        <div class="bus-badge ${bus.badgeCls}">${bus.shortNum}</div>
        <div class="bus-info">
          <div class="bus-name">${bus.name}</div>
          <div class="bus-meta">${bus.busType} &nbsp;·&nbsp; ${bus.frequency}</div>
        </div>
      </div>
      <div id="arr-tag-${bus.id}">${arrivalTagHTML(Math.max(0, mins))}</div>
    </div>

    <div class="route-preview">
      <span>📍</span>
      <span class="route-stop-name">${firstStop}</span>
      <span class="route-dots">→ · · · →</span>
      <span class="route-stop-name">${lastStop}</span>
      <span class="route-dist">${bus.distance} · ${bus.stops.length} stops</span>
    </div>

    <div class="card-actions">
      <button class="btn-status" onclick="checkStatus(${bus.id})" aria-label="Check live status for ${bus.shortNum}">
        📡 Check status
      </button>
      <button class="btn-route" onclick="openModal(${bus.id}, 'route')" aria-label="View full route for ${bus.shortNum}">
        🗺️ Full route
      </button>
    </div>
  </div>
</article>`;
}

// ─── CHECK STATUS ─────────────────────────────────────
window.checkStatus = function (id) {
  const bus = BUS_DATA.find(b => b.id === id);
  if (!bus) return;
  // Set / refresh countdown
  countdowns[id] = bus.nextBusMins[0];
  openModal(id, 'route');
};

// ─── MODAL ────────────────────────────────────────────
window.openModal = function (id, tab) {
  activeBusId    = id;
  activeModalTab = tab || 'route';
  const bus = BUS_DATA.find(b => b.id === id);
  if (!bus) return;

  document.getElementById('modalBadge').textContent = bus.shortNum;
  document.getElementById('modalBadge').className   = `modal-badge ${bus.badgeCls}`;
  document.getElementById('modalTitle').textContent = bus.name;
  document.getElementById('modalSub').textContent   = `${bus.busType}  ·  ${bus.frequency}  ·  Fleet: ${bus.fleet} buses`;

  setModalTab(activeModalTab);
  renderModalBody();
  document.getElementById('modalOverlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
};

window.closeModal = function () {
  document.getElementById('modalOverlay').style.display = 'none';
  document.body.style.overflow = '';
  activeBusId = null;
};

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

window.switchModalTab = function (tab, btn) {
  activeModalTab = tab;
  setModalTab(tab);
  renderModalBody();
};

function setModalTab(tab) {
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  const tabs = { route: 0, arrivals: 1, stats: 2 };
  const allTabs = document.querySelectorAll('.modal-tab');
  if (allTabs[tabs[tab]]) allTabs[tabs[tab]].classList.add('active');
}

function renderModalBody() {
  const bus = BUS_DATA.find(b => b.id === activeBusId);
  if (!bus) return;
  const body = document.getElementById('modalBody');
  if (activeModalTab === 'route')    body.innerHTML = renderRouteTab(bus);
  if (activeModalTab === 'arrivals') body.innerHTML = renderArrivalsTab(bus);
  if (activeModalTab === 'stats')    body.innerHTML = renderStatsTab(bus);
  // Animate on-time bar
  if (activeModalTab === 'stats') {
    setTimeout(() => {
      const bar = document.getElementById('ontimeBar');
      if (bar) bar.style.width = bus.stats.ontime + '%';
    }, 80);
  }
}

// ─── ROUTE TAB ────────────────────────────────────────
function renderRouteTab(bus) {
  const legend = `
<div class="route-legend" aria-label="Map legend">
  <div class="leg-item"><div class="leg-dot passed"></div>Passed</div>
  <div class="leg-item"><div class="leg-dot current"></div>Bus is here</div>
  <div class="leg-item"><div class="leg-dot upcoming"></div>Upcoming</div>
  <div class="leg-item"><div class="leg-dot terminus"></div>Terminus</div>
</div>`;

  const stops = bus.stops.map((stop, i) => {
    const isFirst   = i === 0;
    const isLast    = i === bus.stops.length - 1;
    const isPassed  = i < bus.currentStop;
    const isCurrent = i === bus.currentStop;
    const isTerminus = isFirst || isLast;

    let dotCls, nameCls, etaText;

    if (isTerminus && !isCurrent) {
      dotCls = 'terminus';
    } else if (isCurrent) {
      dotCls = 'current';
    } else if (isPassed) {
      dotCls = 'passed';
    } else {
      dotCls = 'upcoming';
    }

    if (isCurrent) {
      nameCls = 'current';
      etaText = `<div class="stop-eta current">🔴 Bus is here now</div>`;
    } else if (isPassed) {
      nameCls = 'passed';
      etaText = `<div class="stop-eta leaf">✅ Passed</div>`;
    } else {
      nameCls = '';
      const diff = (i - bus.currentStop) * 4 - 1;
      etaText = `<div class="stop-eta">ETA ~${Math.max(1, diff)} min</div>`;
    }

    const lineHtml = isLast ? '' : `<div class="stop-line ${isPassed && !isCurrent ? 'passed' : ''}"></div>`;

    return `
<div class="stop-row">
  <div class="stop-spine">
    <div class="stop-dot ${dotCls}" aria-hidden="true"></div>
    ${lineHtml}
  </div>
  <div class="stop-info">
    <div class="stop-name ${nameCls}">${stop}</div>
    ${etaText}
  </div>
</div>`;
  }).join('');

  return legend + `<div class="stop-list" role="list" aria-label="Bus stops">${stops}</div>`;
}

// ─── ARRIVALS TAB ─────────────────────────────────────
function renderArrivalsTab(bus) {
  const countdown0 = countdowns[bus.id] !== undefined ? countdowns[bus.id] : bus.nextBusMins[0];
  const times = [countdown0, ...bus.nextBusMins.slice(1)];
  const dest = bus.stops[bus.stops.length - 1];

  const rows = times.map((mins, i) => {
    const display = mins <= 0 ? 'Arriving now' : mins === 1 ? '1 min' : `${mins} min`;
    let timeCls = 'time-far';
    if (mins <= 0) timeCls = 'time-now';
    else if (mins <= 2) timeCls = 'time-now';
    else if (mins <= 5) timeCls = 'time-soon';
    else if (mins <= 15) timeCls = 'time-mid';

    const icon = mins <= 2 ? '🚌' : '🚍';

    return `
<div class="arrival-row">
  <div style="display:flex;align-items:center;flex:1;">
    <span class="arrival-icon">${icon}</span>
    <div>
      <div class="arrival-label">Bus ${i + 1} of 4</div>
      <div class="arrival-dir">Towards ${dest}</div>
    </div>
  </div>
  <div class="arrival-time ${timeCls}">${display}</div>
</div>`;
  }).join('');

  return `<div class="arrivals-list">${rows}</div>`;
}

// ─── STATS TAB ────────────────────────────────────────
function renderStatsTab(bus) {
  return `
<div class="stats-grid">
  <div class="stat-box">
    <div class="stat-box-label">On-time rate</div>
    <div class="stat-box-value">${bus.stats.ontime}%</div>
  </div>
  <div class="stat-box">
    <div class="stat-box-label">Avg speed</div>
    <div class="stat-box-value">${bus.stats.speed}</div>
  </div>
  <div class="stat-box">
    <div class="stat-box-label">Stops</div>
    <div class="stat-box-value">${bus.stats.stops}</div>
  </div>
  <div class="stat-box">
    <div class="stat-box-label">Fleet size</div>
    <div class="stat-box-value">${bus.fleet}</div>
  </div>
  <div class="stat-box">
    <div class="stat-box-label">Frequency</div>
    <div class="stat-box-value">${bus.frequency.replace('Every ', '')}</div>
  </div>
  <div class="stat-box">
    <div class="stat-box-label">Route length</div>
    <div class="stat-box-value">${bus.distance}</div>
  </div>
</div>

<div class="ontime-bar-wrap">
  <div class="ontime-bar-label">
    <span>On-time performance</span>
    <span>${bus.stats.ontime}%</span>
  </div>
  <div class="ontime-bar-track">
    <div class="ontime-bar-fill" id="ontimeBar" style="width:0%"></div>
  </div>
</div>`;
}