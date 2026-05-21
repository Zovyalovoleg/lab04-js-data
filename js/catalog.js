document.addEventListener('DOMContentLoaded', initCatalogPage);

async function loadItems() {
  const response = await fetch('../data/items.json');
  if (!response.ok) throw new Error('Не вдалося завантажити дані');
  return response.json();
}

let allItems = [];
let visibleCount = 4;

async function initCatalogPage() {
  try {
    showLoadingState();
    allItems = await loadItems();
    hideLoadingState();
    renderCatalog(allItems.slice(0, visibleCount));
    updateShowMoreButton(allItems.length);
    initControls();
  } catch (err) {
    showErrorState(err.message);
  }
}

function renderCatalog(items) {
  const container = document.querySelector('[data-catalog]');
  container.innerHTML = '';
  if (items.length === 0) {
    container.innerHTML = '<p>Нічого не знайдено</p>';
    return;
  }
  items.forEach(item => {
    const card = document.createElement('div');
    const favoriteLabel = typeof isFavorite === 'function' && isFavorite(item.id) ? 'Видалити з обраного' : 'В обране';
    card.className = 'card';
    card.innerHTML = `
      <img class="card-image" src="../${item.image}" alt="${item.title}">
      <div class="card-body">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="card-meta">
          <span>Категорія: ${item.category}</span>
          <span>Рейтинг: ${item.rating}</span>
        </div>
        <div class="card-actions">
          <button class="button-secondary" onclick="toggleFavorite(${item.id}); this.textContent = this.textContent === 'В обране' ? 'Видалити з обраного' : 'В обране';">${favoriteLabel}</button>
          <a class="details-link" href="details.html?id=${item.id}">Детальніше</a>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function initControls() {
  const search = document.getElementById('search');
  const category = document.getElementById('category');
  const sort = document.getElementById('sort');
  const showMore = document.getElementById('showMore');

  if (search) search.addEventListener('input', () => {
    visibleCount = 4;
    applyFilters();
  });
  if (category) category.addEventListener('change', () => {
    visibleCount = 4;
    applyFilters();
  });
  if (sort) sort.addEventListener('change', () => {
    visibleCount = 4;
    applyFilters();
  });
  if (showMore) showMore.addEventListener('click', () => {
    visibleCount += 4;
    applyFilters();
  });
}

function applyFilters() {
  const query = document.getElementById('search').value.toLowerCase();
  const category = document.getElementById('category').value;
  const sortBy = document.getElementById('sort').value;

  let filtered = allItems.filter(item =>
    (item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)) &&
    (category === 'all' || item.category === category)
  );

  if (sortBy === 'title-asc') filtered.sort((a, b) => a.title.localeCompare(b.title));
  if (sortBy === 'title-desc') filtered.sort((a, b) => b.title.localeCompare(a.title));
  if (sortBy === 'rating-desc') filtered.sort((a, b) => b.rating - a.rating);

  renderCatalog(filtered.slice(0, visibleCount));
  updateShowMoreButton(filtered.length);
}

function updateShowMoreButton(totalCount) {
  const button = document.getElementById('showMore');
  if (!button) return;
  button.disabled = visibleCount >= totalCount;
  button.style.display = totalCount > visibleCount ? 'inline-block' : 'none';
}

function showLoadingState() {
  document.querySelector('[data-catalog]').innerHTML = '<p>Завантаження...</p>';
}
function hideLoadingState() {}
function showErrorState(msg) {
  document.querySelector('[data-catalog]').innerHTML = `<p>Помилка: ${msg}</p>`;
}
