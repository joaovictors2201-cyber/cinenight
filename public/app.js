const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const resultsEl = document.getElementById('results');

const searchSection = document.getElementById('search-section');
const selectionSection = document.getElementById('selection-section');
const ticketSection = document.getElementById('ticket-section');

const movieDetailEl = document.getElementById('movie-detail');
const orderForm = document.getElementById('order-form');
const backBtn = document.getElementById('back-btn');
const newSessionBtn = document.getElementById('new-session-btn');
const ticketEl = document.getElementById('ticket');

const POSTER_BASE = 'https://image.tmdb.org/t/p/w300';
let selectedMovie = null;

searchForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const q = searchInput.value.trim();
  if (!q) return;
  resultsEl.innerHTML = '<p>Buscando...</p>';
  try {
    const res = await fetch(`/api/tmdb?action=search&q=${encodeURIComponent(q)}`);
    const data = await res.json();
    renderResults(data.results || []);
  } catch (err) {
    resultsEl.innerHTML = '<p>Erro ao buscar filmes.</p>';
  }
});

function renderResults(movies) {
  if (!movies.length) {
    resultsEl.innerHTML = '<p>Nenhum filme encontrado.</p>';
    return;
  }
  resultsEl.innerHTML = '';
  movies.forEach((movie) => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    const poster = movie.poster_path ? `${POSTER_BASE}${movie.poster_path}` : '';
    card.innerHTML = `
      <img src="${poster}" alt="${escapeHtml(movie.title)}">
      <div class="title">${escapeHtml(movie.title)} ${movie.release_date ? `(${movie.release_date.slice(0,4)})` : ''}</div>
    `;
    card.addEventListener('click', () => selectMovie(movie.id));
    resultsEl.appendChild(card);
  });
}

async function selectMovie(id) {
  movieDetailEl.innerHTML = '<p>Carregando...</p>';
  searchSection.classList.add('hidden');
  selectionSection.classList.remove('hidden');
  ticketSection.classList.add('hidden');

  const res = await fetch(`/api/tmdb?action=details&id=${id}`);
  const movie = await res.json();
  selectedMovie = movie;

  const poster = movie.poster_path ? `${POSTER_BASE}${movie.poster_path}` : '';
  movieDetailEl.innerHTML = `
    <img src="${poster}" alt="${escapeHtml(movie.title)}">
    <div>
      <h2>${escapeHtml(movie.title)}</h2>
      <p>${escapeHtml(movie.overview || 'Sem sinopse disponível.')}</p>
    </div>
  `;
  orderForm.reset();
}

backBtn.addEventListener('click', () => {
  selectionSection.classList.add('hidden');
  searchSection.classList.remove('hidden');
});

orderForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(orderForm);
  const popcornFlavor = formData.get('popcornFlavor');
  const popcornSize = formData.get('popcornSize');
  const drink = formData.get('drink');
  const time = formData.get('time');

  renderTicket({ popcornFlavor, popcornSize, drink, time });
});

function renderTicket({ popcornFlavor, popcornSize, drink, time }) {
  selectionSection.classList.add('hidden');
  ticketSection.classList.remove('hidden');

  const poster = selectedMovie.poster_path ? `${POSTER_BASE}${selectedMovie.poster_path}` : '';
  const flavorLabel = popcornFlavor === 'doce' ? 'Doce' : 'Salgada';
  const sizeLabel = { pequena: 'Pequena', media: 'Média', grande: 'Grande' }[popcornSize];
  const drinkLabel = drink === 'refri' ? 'Refrigerante' : 'Alcoólico';

  ticketEl.innerHTML = `
    <img src="${poster}" alt="${escapeHtml(selectedMovie.title)}">
    <h2>${escapeHtml(selectedMovie.title)}</h2>
    <p><strong>Sessão:</strong> ${time}</p>
    <p><strong>Pipoca:</strong> ${flavorLabel} - ${sizeLabel}</p>
    <p><strong>Bebida:</strong> ${drinkLabel}</p>
    <p>Boa sessão! 🎬</p>
  `;
}

newSessionBtn.addEventListener('click', () => {
  selectedMovie = null;
  ticketSection.classList.add('hidden');
  searchSection.classList.remove('hidden');
  searchInput.value = '';
  resultsEl.innerHTML = '';
});

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
