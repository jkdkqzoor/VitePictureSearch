import { renderImages, openModal, renderFavorites } from './render.js';

const API_KEY = import.meta.env.VITE_PIXABAY_KEY;
const PER_PAGE = 9;

let query = '';
let page = 1;
let totalPages = 1;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentView = 'search'; // search or favorites


//obj of elements for easy export if needed
const elements = {
    form: document.getElementById('searchForm'),
    input: document.getElementById('searchInput'),
    gallery: document.getElementById('gallery'),
    spinner: document.getElementById('spinner'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    pageInfo: document.getElementById('pageInfo'),
    favoritesBtn: document.getElementById('favoritesBtn'),
    modal: document.getElementById('modal')
};

export function initApp(){
    setupEvents();

    if (favorites.length > 0){
        elements.favoritesBtn.textContent = `★ ${favorites.length}`;//count of favorites
    }
}

function setupEvents(){
    elements.form.addEventListener('submit', handleSearch);
    elements.prevBtn.addEventListener('click', () => navigatePage(-1));
    elements.nextBtn.addEventListener('click', () => navigatePage(1));
    elements.favoritesBtn.addEventListener('click', toggleFavorites);

    //modal events

    document.getElementById('closeModal').addEventListener('click', closeModal);
    elements.modal.addEventListener('click', e => {
        if(e.target === elements.modal) closeModal();
    });

    document.addEventListener('keydown', e => {
        if(e.key === 'Escape') closeModal();
    });
}

//async function: form validation; favorites update

async function handleSearch(e) {
    e.preventDefault();
    query = elements.input.value.trim();
    if(!query) return;

    page = 1;
    currentView = 'search';
    elements.favoritesBtn.textContent = `★ ${favorites.length}`;
    await fetchImages();

}

//API fetch

async function fetchImages(){
    elements.spinner.classList.remove('hidden');
    elements.gallery.innerHTML = ``;
    
    try{
        const res = await fetch(
            `https://pixabay.com/api/?key=${API_KEY}&q=${encodeURIComponent(query)}&page=${page}&per_page=${PER_PAGE}&image_type=photo`
            );
            console.log(res);

        if(!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        console.log(data);

        totalPages = Math.ceil(Math.max(1, data.totalHits / PER_PAGE));
        renderImages(data.hits, elements.gallery);
        updatePagination();

    }catch(err){
        elements.gallery.innerHTML = `<p class="error">Failed to load images. Check your API key or try again.</p>`;
        console.error(err);
    }finally{
        elements.spinner.classList.add('hidden');
    }
}

//go to page

function navigatePage(direction){
    const newPage = page + direction;
    if (newPage >= 1 && newPage <= totalPages){
        page = newPage;
        fetchImages();
    }
}

//pagination
function updatePagination(){
    elements.pageInfo.textContent = `Page ${page} of ${totalPages}`;
    elements.prevBtn.disabled = page === 1;
    elements.nextBtn.disabled = page === totalPages; 
}

function toggleFavorites(){
    if (currentView === 'favorites'){
        if (query) fetchImages();
        else elements.gallery.innerHTML = '<p class="empty">Enter a search term</p>';
        currentView = 'search';
        elements.favoritesBtn.textContent = `★ ${favorites.length}`;
    }else{
        renderFavorites();
        currentView = 'favorites';
        elements.favoritesBtn.textContent = 'Back to Search';
    }
}

function closeModal(){
    elements.modal.classList.add('hidden');   
}

export function toggleFavorite(img){
    const index = favorites.findIndex(f => f.id === img.id);
    if (index === -1){
        favorites.push({
            id:img.id,
            webformatURL:img.webformatURL,
            largeImageURL:img.largeImageURL,
            tags: img.tags,
            user: img.user
        });
    }else{
        favorites.splice(index, 1);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    elements.favoritesBtn.textContent = `★ ${favorites.length}`;
    
    //if back to favorites view

    if(currentView === 'favorites') renderFavorites();
    
    return favorites.some(f => f.id === img.id);
}

export function getFavorites(){
    return favorites;
}