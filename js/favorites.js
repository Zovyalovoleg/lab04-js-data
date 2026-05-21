const favoritesKey = 'catalogFavorites';

function readFavorites() {
  return JSON.parse(localStorage.getItem(favoritesKey) || '[]');
}

function saveFavorites(ids) {
  localStorage.setItem(favoritesKey, JSON.stringify(ids));
}

function isFavorite(id) {
  return readFavorites().includes(id);
}

function toggleFavorite(id) {
  let favs = readFavorites();
  if (favs.includes(id)) {
    favs = favs.filter(f => f !== id);
  } else {
    favs.push(id);
  }
  saveFavorites(favs);
  return favs;
}

// Відображення favorites.html
document.addEventListener('DOMContentLoaded', async () => {
  const container = document.querySelector('[data-favorites]');
  if (!container) return;
  container.innerHTML = '<p>Завантаження...</p>';

  try {
    const response = await fetch('../data/items.json');
    if (!response.ok) throw new Error('Не вдалося завантажити дані');
    const items = await response.json();
    const favIds = readFavorites();
    const favItems = items.filter(item => favIds.includes(item.id));

    if (favItems.length === 0) {
      container.innerHTML = '<p>Список обраного порожній</p>';
      return;
    }

    container.innerHTML = '';
    favItems.forEach(item => {
      const card = document.createElement('div');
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
            <a class="details-link" href="details.html?id=${item.id}">Детальніше</a>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    container.innerHTML = `<p>Помилка: ${error.message}</p>`;
  }
});
