import { POKEMON_DATA } from '../data/pokemon.js';
import { RENEGADE_PLATINUM_BATTLES } from '../data/renegade-platinum.js';
import { getBattleScore, getMatchupLabel } from './typeCalc.js';

const TEAM_SIZE = 6;
const LINE_COLOURS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];
const SHOWDOWN_SPRITE_BASE = 'https://play.pokemonshowdown.com/sprites/gen5';

const team = [];
let activeSlot = null;
let chartInstance = null;
let tooltipCleanup = null;
let statusMessageTimeout = null;

const zoneBandsPlugin = {
  id: 'zoneBands',
  afterDraw(chart) {
    const { ctx, chartArea, scales } = chart;
    if (!chartArea || !scales.y) return;

    const bands = [
      { from: 0, to: 1, color: 'rgba(255,50,50,0.12)' },
      { from: 1, to: 2, color: 'rgba(255,140,0,0.10)' },
      { from: 2, to: 3, color: 'rgba(255,255,255,0.03)' },
      { from: 3, to: 5, color: 'rgba(57,255,20,0.08)' },
    ];

    ctx.save();
    for (const band of bands) {
      const top = scales.y.getPixelForValue(band.to);
      const bottom = scales.y.getPixelForValue(band.from);
      ctx.fillStyle = band.color;
      ctx.fillRect(chartArea.left, top, chartArea.right - chartArea.left, bottom - top);
    }
    ctx.restore();
  },
};

function injectRuntimeStyles() {
  if (document.getElementById('app-runtime-styles')) return;

  const style = document.createElement('style');
  style.id = 'app-runtime-styles';
  style.textContent = `
    @keyframes slotPulse {
      0%, 100% { box-shadow: 0 0 8px #39ff14; }
      50% { box-shadow: 0 0 20px #39ff14; }
    }

    @keyframes cursorBlink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }

    .slot-card.is-active-slot {
      animation: slotPulse 1.1s ease-in-out infinite;
      border-color: #39ff14;
    }

    .analyse-btn .analyse-cursor {
      display: inline-block;
      margin-left: 0.15em;
      opacity: 1;
    }

    .analyse-btn.is-calculating .analyse-cursor {
      animation: cursorBlink 0.6s steps(1, end) infinite;
    }

    #battleTooltip .tooltip-section {
      margin-top: 0.5rem;
    }

    #battleTooltip .tooltip-line {
      display: block;
      white-space: nowrap;
    }

    #battleTooltip .tooltip-divider {
      display: block;
      height: 1px;
      margin: 0.45rem 0;
      background: rgba(57,255,20,0.18);
    }

    #chartLegend .legend-sprite {
      width: 24px;
      height: 24px;
      image-rendering: pixelated;
    }
  `;

  document.head.appendChild(style);
}

function getFilledCount() {
  return team.filter(Boolean).length;
}

function findNextEmptySlot() {
  for (let index = 0; index < TEAM_SIZE; index += 1) {
    if (!team[index]) return index;
  }
  return null;
}

function trimTrailingEmptySlots() {
  while (team.length > 0 && !team[team.length - 1]) {
    team.pop();
  }
}

function normaliseSpriteName(name) {
  if (name === 'Nidoran♀') return 'nidoran-f';
  if (name === 'Nidoran♂') return 'nidoran-m';
  if (name === 'Mr. Mime') return 'mr-mime';
  if (name === 'Mime Jr.') return 'mime-jr';
  if (name === 'Farfetch\'d') return 'farfetchd';

  return name
    .toLowerCase()
    .replace(/♀/g, '-f')
    .replace(/♂/g, '-m')
    .replace(/\./g, '')
    .replace(/'/g, '')
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-');
}

function getSpriteUrl(name) {
  return `${SHOWDOWN_SPRITE_BASE}/${normaliseSpriteName(name)}.png`;
}

function createTypeBadge(type) {
  const badge = document.createElement('span');
  badge.className = `type-badge type-${type}`;
  badge.textContent = type;
  return badge;
}

function buildTypesFragment(types) {
  const fragment = document.createDocumentFragment();
  types.forEach((type) => fragment.appendChild(createTypeBadge(type)));
  return fragment;
}

function getSlotCard(index) {
  return document.querySelector(`.slot-card[data-slot="${index}"]`);
}

function renderSlots() {
  for (let index = 0; index < TEAM_SIZE; index += 1) {
    const slotCard = getSlotCard(index);
    if (!slotCard) continue;

    const pokemon = team[index];
    const spriteWrap = slotCard.querySelector('.slot-sprite-wrap');
    const nameEl = slotCard.querySelector('.slot-name');
    const typesEl = slotCard.querySelector('.slot-types');
    const clearButton = slotCard.querySelector('.slot-clear');

    slotCard.classList.toggle('filled', Boolean(pokemon));
    slotCard.classList.toggle('is-active-slot', activeSlot === index);

    if (pokemon) {
      spriteWrap.innerHTML = `<img src="${getSpriteUrl(pokemon.name)}" alt="${pokemon.name}" />`;
      nameEl.textContent = pokemon.name;
      typesEl.replaceChildren(buildTypesFragment(pokemon.types));
      clearButton.style.display = 'flex';
    } else {
      spriteWrap.replaceChildren();
      nameEl.textContent = 'Empty';
      typesEl.replaceChildren();
      clearButton.style.display = 'none';
    }
  }

  updateAnalyseButton();
}

function placePokemonInSlot(pokemon, targetIndex) {
  const slotIndex = targetIndex ?? findNextEmptySlot();
  if (slotIndex === null) return;

  team[slotIndex] = { ...pokemon };
  activeSlot = null;
  renderSlots();
}

function hideSearchResults() {
  const results = document.querySelector('#searchResults');
  if (!results) return;
  results.innerHTML = '';
  results.style.display = 'none';
  results.classList.remove('preview');
}

function showNoResultsRow() {
  const results = document.querySelector('#searchResults');
  if (!results) return;

  const row = document.createElement('div');
  row.className = 'result-row no-results';
  row.setAttribute('role', 'status');
  row.textContent = 'No Pokémon found';

  results.replaceChildren(row);
  results.style.display = 'block';
}

function renderSearchResults(matches) {
  const results = document.querySelector('#searchResults');
  if (!results) return;

  results.replaceChildren();
  results.classList.remove('preview');

  if (matches.length === 0) {
    showNoResultsRow();
    return;
  }

  matches.forEach((pokemon, index) => {
    const row = document.createElement('div');
    row.className = `result-row${index === 0 ? ' active' : ''}`;
    row.setAttribute('role', 'option');

    const sprite = document.createElement('img');
    sprite.className = 'result-sprite';
    sprite.src = getSpriteUrl(pokemon.name);
    sprite.alt = pokemon.name;

    const name = document.createElement('span');
    name.className = 'result-name';
    name.textContent = pokemon.name;

    const types = document.createElement('div');
    types.className = 'result-types';
    types.appendChild(buildTypesFragment(pokemon.types));

    row.append(sprite, name, types);
    row.addEventListener('click', () => {
      const searchInput = document.querySelector('#pokemonSearch');
      placePokemonInSlot(pokemon, activeSlot);
      if (searchInput) {
        searchInput.value = '';
      }
      hideSearchResults();
    });

    results.appendChild(row);
  });

  results.style.display = 'block';
}

function initSearch() {
  const searchInput = document.querySelector('#pokemonSearch');
  const results = document.querySelector('#searchResults');
  const searchBlock = document.querySelector('.search-block');

  if (!searchInput || !results || !searchBlock) return;

  hideSearchResults();

  searchInput.addEventListener('input', (event) => {
    const query = event.target.value.trim().toLowerCase();
    if (!query) {
      hideSearchResults();
      return;
    }

    const matches = Object.keys(POKEMON_DATA)
      .map((key) => POKEMON_DATA[key])
      .filter((pokemon) => pokemon.name.toLowerCase().includes(query))
      .slice(0, 8);

    renderSearchResults(matches);
  });

  document.addEventListener('click', (event) => {
    if (!searchBlock.contains(event.target)) {
      hideSearchResults();
    }
  });
}

function initSlots() {
  const slotCards = document.querySelectorAll('.slot-card');
  slotCards.forEach((slotCard) => {
    const index = Number(slotCard.dataset.slot);
    const clearButton = slotCard.querySelector('.slot-clear');

    clearButton?.addEventListener('click', (event) => {
      event.stopPropagation();
      delete team[index];
      if (activeSlot === index) {
        activeSlot = null;
      }
      trimTrailingEmptySlots();
      renderSlots();
    });

    slotCard.addEventListener('click', () => {
      activeSlot = index;
      renderSlots();
      document.querySelector('#pokemonSearch')?.focus();
    });
  });

  renderSlots();
}

function renderLegend(datasets) {
  const legend = document.querySelector('#chartLegend');
  if (!legend) return;

  legend.replaceChildren();

  datasets.forEach((dataset) => {
    const item = document.createElement('div');
    item.className = 'legend-item';

    const dot = document.createElement('div');
    dot.className = 'legend-dot';
    dot.style.background = dataset.borderColor;

    const sprite = document.createElement('img');
    sprite.className = 'legend-sprite';
    sprite.src = dataset.sprite;
    sprite.alt = dataset.label;

    const name = document.createElement('span');
    name.textContent = dataset.label;

    item.append(dot, sprite, name);
    legend.appendChild(item);
  });
}

function showChartStatusMessage(message) {
  const status = document.querySelector('#chartStatus');
  if (!status) return;

  if (statusMessageTimeout) {
    window.clearTimeout(statusMessageTimeout);
    statusMessageTimeout = null;
  }

  status.textContent = message;
  status.classList.add('visible');

  statusMessageTimeout = window.setTimeout(() => {
    status.classList.remove('visible');
    status.textContent = '';
    statusMessageTimeout = null;
  }, 2600);
}

function hideChartStatusMessage() {
  const status = document.querySelector('#chartStatus');
  if (!status) return;

  if (statusMessageTimeout) {
    window.clearTimeout(statusMessageTimeout);
    statusMessageTimeout = null;
  }

  status.classList.remove('visible');
  status.textContent = '';
}

function positionTooltip(tooltip, mouseEvent) {
  const offset = 16;
  const maxLeft = window.scrollX + window.innerWidth - tooltip.offsetWidth - 8;
  const maxTop = window.scrollY + window.innerHeight - tooltip.offsetHeight - 8;
  const left = Math.min(mouseEvent.pageX + offset, maxLeft);
  const top = Math.min(mouseEvent.pageY + offset, maxTop);

  tooltip.style.left = `${Math.max(window.scrollX + 8, left)}px`;
  tooltip.style.top = `${Math.max(window.scrollY + 8, top)}px`;
}

function buildBattleTooltipContent(battle, datasets, battleIndex) {
  const wrapper = document.createElement('div');

  const title = document.createElement('strong');
  title.textContent = `${battle.trainer} (${battle.class})`;
  wrapper.appendChild(title);

  const enemySection = document.createElement('div');
  enemySection.className = 'tooltip-section';
  battle.team.forEach((enemy) => {
    const line = document.createElement('span');
    line.className = 'tooltip-line';
    line.textContent = `${enemy.species} (Lv.${enemy.level})`;
    enemySection.appendChild(line);
  });
  wrapper.appendChild(enemySection);

  const divider = document.createElement('span');
  divider.className = 'tooltip-divider';
  wrapper.appendChild(divider);

  const teamSection = document.createElement('div');
  teamSection.className = 'tooltip-section';
  datasets.forEach((dataset) => {
    const score = dataset.data[battleIndex];
    const matchup = getMatchupLabel(score);
    const line = document.createElement('span');
    line.className = 'tooltip-line';
    line.style.color = matchup.color;
    line.textContent = `${dataset.label}: ${score.toFixed(2)} - ${matchup.label}`;
    teamSection.appendChild(line);
  });
  wrapper.appendChild(teamSection);

  return wrapper;
}

function bindChartTooltip(chart, battles, datasets) {
  const canvas = chart.canvas;
  const tooltip = document.querySelector('#battleTooltip');
  if (!canvas || !tooltip) return;

  const hideTooltip = () => {
    tooltip.style.display = 'none';
  };

  const handleMove = (event) => {
    const points = chart.getElementsAtEventForMode(event, 'nearest', { intersect: true }, false);
    if (!points.length) {
      hideTooltip();
      return;
    }

    const { index } = points[0];
    const battle = battles[index];
    if (!battle) {
      hideTooltip();
      return;
    }

    tooltip.replaceChildren(buildBattleTooltipContent(battle, datasets, index));
    tooltip.style.display = 'block';
    positionTooltip(tooltip, event);
  };

  canvas.addEventListener('mousemove', handleMove);
  canvas.addEventListener('mouseleave', hideTooltip);

  tooltipCleanup = () => {
    canvas.removeEventListener('mousemove', handleMove);
    canvas.removeEventListener('mouseleave', hideTooltip);
    hideTooltip();
  };
}

function renderChart(battles, datasets) {
  const chartContainer = document.querySelector('#chart-container');
  const canvas = document.querySelector('#teamChart');
  const chartTitle = document.querySelector('#chartTitle');
  if (!chartContainer || !canvas) return;

  chartContainer.classList.add('visible');
  chartContainer.classList.remove('hidden');
  if (chartTitle) {
    chartTitle.textContent = 'Renegade Platinum — Type Coverage Analysis';
  }

  if (tooltipCleanup) {
    tooltipCleanup();
    tooltipCleanup = null;
  }

  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }

  const labels = battles.map((battle) => `${battle.trainer} (${battle.class})`);
  const ctx = canvas.getContext('2d');

  chartInstance = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets },
    plugins: [zoneBandsPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'nearest',
        intersect: true,
      },
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false },
      },
      scales: {
        x: {
          ticks: {
            color: '#c8c8d8',
            maxRotation: 60,
            minRotation: 60,
          },
          grid: {
            color: 'rgba(255,255,255,0.08)',
          },
        },
        y: {
          min: 0,
          max: 5,
          ticks: {
            stepSize: 1,
            color: '#c8c8d8',
            callback(value) {
              const labelsByScore = {
                0: 'Immune',
                1: 'Quad Resist',
                2: 'Resisted',
                3: 'Neutral',
                4: 'Super Effective',
                5: 'Quad Effective',
              };
              return labelsByScore[value] ?? value;
            },
          },
          grid: {
            color: 'rgba(255,255,255,0.08)',
          },
        },
      },
    },
  });

  bindChartTooltip(chartInstance, battles, datasets);
  renderLegend(datasets);
}

function analyseTeam() {
  const filledCount = getFilledCount();
  if (filledCount === 0) return;

  const analyseButton = document.querySelector('#analyseBtn');
  if (!analyseButton) return;

  const originalText = 'ANALYSE TEAM →';
  analyseButton.innerHTML = 'CALCULATING<span class="analyse-cursor">▋</span>';
  analyseButton.classList.add('is-calculating');
  analyseButton.disabled = true;

  window.setTimeout(() => {
    const activeTeam = team
      .map((pokemon, slotIndex) => (pokemon ? { pokemon, slotIndex } : null))
      .filter(Boolean);

    const datasets = activeTeam.map(({ pokemon, slotIndex }) => ({
      label: pokemon.name,
      data: RENEGADE_PLATINUM_BATTLES.map((battle) => getBattleScore(pokemon.types, battle.team)),
      borderColor: LINE_COLOURS[slotIndex],
      backgroundColor: LINE_COLOURS[slotIndex],
      pointBackgroundColor: LINE_COLOURS[slotIndex],
      pointBorderColor: '#0a0a0f',
      pointHoverBackgroundColor: LINE_COLOURS[slotIndex],
      pointHoverBorderColor: '#ffffff',
      borderWidth: 3,
      tension: 0.3,
      pointRadius: 5,
      pointHoverRadius: 8,
      fill: false,
      sprite: getSpriteUrl(pokemon.name),
    }));

    renderChart(RENEGADE_PLATINUM_BATTLES, datasets);

    if (filledCount < TEAM_SIZE) {
      showChartStatusMessage(`Showing ${filledCount}/6 Pokémon — add more for a full analysis`);
    } else {
      hideChartStatusMessage();
    }

    analyseButton.textContent = originalText;
    analyseButton.classList.remove('is-calculating');
    updateAnalyseButton();

    document.querySelector('#chart-container')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, 400);
}

function updateAnalyseButton() {
  const analyseButton = document.querySelector('#analyseBtn');
  if (!analyseButton) return;

  const hasPokemon = getFilledCount() > 0;
  analyseButton.disabled = !hasPokemon;
  analyseButton.classList.toggle('disabled', !hasPokemon);
}

document.addEventListener('DOMContentLoaded', () => {
  injectRuntimeStyles();
  initSlots();
  initSearch();
  document.querySelector('#analyseBtn')?.addEventListener('click', analyseTeam);
  updateAnalyseButton();
});
