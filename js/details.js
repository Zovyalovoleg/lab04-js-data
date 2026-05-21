document.addEventListener('DOMContentLoaded', async () => {
  const container = document.querySelector('[data-details]');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));

  if (!params.has('id') || isNaN(id)) {
    container.innerHTML = '<p>Немає даних для відображення</p>';
    return;
  }

  try {
    const response = await fetch('../data/items.json');
    if (!response.ok) throw new Error('Не вдалося завантажити дані');
    const items = await response.json();
    const item = items.find(i => i.id === id);

    if (!item) {
      container.innerHTML = '<p>Елемент не знайдено</p>';
      return;
    }

    const favoriteLabel = typeof isFavorite === 'function' && isFavorite(item.id) ? 'Видалити з обраного' : 'В обране';
    container.innerHTML = `
      <div class="details-preview">
        <img class="details-image" src="../${item.image}" alt="${item.title}">
        <div class="details-info">
          <h2>${item.title}</h2>
          <p>${item.description}</p>
          <div class="details-meta">
            <span>Категорія: ${item.category}</span>
            <span>Рейтинг: ${item.rating}</span>
          </div>
          <div class="details-price">Ціна: <strong>${item.price}$</strong></div>
          <button id="favoriteButton" class="button-primary">${favoriteLabel}</button>
        </div>
      </div>
    `;
    const favoriteButton = document.getElementById('favoriteButton');
    if (favoriteButton) {
      favoriteButton.addEventListener('click', () => {
        toggleFavorite(item.id);
        favoriteButton.textContent = favoriteButton.textContent === 'В обране' ? 'Видалити з обраного' : 'В обране';
      });
    }
  } catch (err) {
    container.innerHTML = `<p>Помилка: ${err.message}</p>`;
  }
});
