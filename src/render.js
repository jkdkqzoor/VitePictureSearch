import { toggleFavorite } from './logic.js';

export function renderImages(images, gallery){
    gallery.innerHTML = '';

    if(!images || images.length === 0){
        gallery.innerHTML = '<p class="empty">No images found</p>';
        return;
    }

    images.forEach(img => {
        const card = createImageCard(img);
        gallery.appendChild(card);
    });

}

function createImageCard(img){
    const card = document.createElement('div');
    card.className = 'card';
    const isFav = JSON.parse(localStorage.getItem('favorites') || '[]').some(f => f.id === img.id);

    card.innerHTML = `
    <div class="image-wrapper">
        <img src="${img.webformatURL}" alt="${img.tags}" loading="lazy">
    </div>
    <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${img.id}">
        ${isFav ? '★' : '☆'}
    </button>
    `

    card.querySelector('img').addEventListener('click', () => openModal(img));

    const favBtn = card.querySelector('.fav-btn');
    favBtn.addEventListener('click', e => {
        e.stopPropagation();
        const nowFav = toggleFavorite(img);
        favBtn.textContent = nowFav ? '★' : '☆';
        favBtn.classList.toggle('active', nowFav)
    });

    return card;
}

export function renderFavorites(){
    const gallery = document.getElementById('gallery');
    const favorites = JSON.parse(localStorage.getItem('favorites')||'[]');

    gallery.innerHTML = ``;
    if(favorites.length === 0){
        gallery.innerHTML = `<p class="empty">No favorites yet. Search and star some images!</p>`;
        return;
    }

    favorites.forEach(fav => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
        <div class="image-wrapper">
            <img src="${fav.webformatURL}" alt="${fav.tags || 'favorite'}" loading="lazy">
        </div>
        <div class="card-info">
            <small>${fav.user || 'Unknown'}</small>
            <button class="fav-btn active" data-it="${fav.id}">★</button>
        </div>
        `;
        
        card.querySelector('img').addEventListener('click',() => openModal({
            largeImageURL: fav.largeImageURL,
            tags: fav.tags,
            user: fav.user,
            likes: 0,
            downlods: 0
        }));

        card.querySelector('.fav-btn').addEventListener('click',e => {
            e.stopPropagation();
            toggleFavorite({
                id:fav.id,
                webformatURL: fav.webformatURL,
                largeImageURL: fav.largeImageURL
            });
            e.target.closest('.card').remove();
        });

        gallery.appendChild(card);
    });
}

export function openModal(img){
    const modal = document.getElementById('modal');
    const modalInfo = document.getElementById('modalInfo');
    const modalImage = document.getElementById('modalImg');

    modal.classList.remove('hidden');
    modalImage.src = img.largeImageURL;
    modalImage.alt = img.tags || 'image';
    modalInfo.innerHTML = `
        <strong>Author:</strong>${img.user || 'Unknown'}<br>
        <strong>Tags:</strong>${img.tags || 'N/A'}<br>
        <strong>Likes:</strong>${img.likes || 0}<br>
        <strong>Downloads:</strong>${img.downloads || 0}
        `;


}