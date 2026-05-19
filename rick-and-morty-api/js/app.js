let allCharacters = [];
let currentPage = 1;
let totalPages = 42;
let filteredCharacters = [];

const loading = document.getElementById('loading');
const charactersGrid = document.getElementById('characters-grid');
const noResults = document.getElementById('no-results');
const searchInput = document.getElementById('search-input');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const pageIndicator = document.getElementById('page-indicator');

const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');
const modalName = document.getElementById('modal-name');
const modalStatus = document.getElementById('modal-status');
const modalSpecies = document.getElementById('modal-species');
const modalOrigin = document.getElementById('modal-origin');
const modalLocation = document.getElementById('modal-location');
const modalEpisodes = document.getElementById('modal-episodes');

async function fetchAllCharacters() {
    loading.classList.remove('hidden');
    
    try {
        const response = await fetch('https://rickandmortyapi.com/api/character');
        const data = await response.json();
        totalPages = data.info.pages;
        
        const allResults = [];
        for (let i = 1; i <= totalPages; i++) {
            const pageResponse = await fetch(`https://rickandmortyapi.com/api/character?page=${i}`);
            const pageData = await pageResponse.json();
            allResults.push(...pageData.results);
            
            if (i === 1) {
                allCharacters = allResults;
                displayCharacters(allCharacters.slice(0, 20));
            }
        }
        
        allCharacters = allResults;
        displayCharacters(allCharacters.slice(0, 20));
        
    } catch (error) {
        console.error('Error:', error);
        charactersGrid.innerHTML = '<p class="no-results">Error al cargar personajes</p>';
    } finally {
        loading.classList.add('hidden');
    }
}

function displayCharacters(characters) {
    if (characters.length === 0) {
        charactersGrid.innerHTML = '';
        noResults.classList.remove('hidden');
        return;
    }
    
    noResults.classList.add('hidden');
    
    charactersGrid.innerHTML = characters.map((char, index) => `
        <div class="character-card" data-index="${index}" onclick="showCharacterDetails(${index})">
            <img src="${char.image}" alt="${char.name}">
            <div class="character-info">
                <h3>${char.name}</h3>
                <div class="character-status">
                    <span class="status-dot ${char.status.toLowerCase()}"></span>
                    <span>${char.status}</span>
                    <span>• ${char.species}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function showCharacterDetails(index) {
    const char = filteredCharacters.length > 0 ? filteredCharacters[index] : allCharacters[index];
    
    modalImage.src = char.image;
    modalName.textContent = char.name;
    modalStatus.textContent = char.status;
    modalSpecies.textContent = char.species;
    modalOrigin.textContent = char.origin.name;
    modalLocation.textContent = char.location.name;
    modalEpisodes.textContent = char.episode.length;
    
    const statusSpan = document.getElementById('modal-status');
    if (char.status === 'Alive') {
        statusSpan.style.color = '#00ff88';
    } else if (char.status === 'Dead') {
        statusSpan.style.color = '#ef4444';
    } else {
        statusSpan.style.color = '#6b7280';
    }
    
    modal.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
}

function searchCharacters(query) {
    if (!query.trim()) {
        filteredCharacters = [];
        displayCharacters(allCharacters.slice((currentPage - 1) * 20, currentPage * 20));
        return;
    }
    
    filteredCharacters = allCharacters.filter(char => 
        char.name.toLowerCase().includes(query.toLowerCase())
    );
    
    displayCharacters(filteredCharacters);
    pageIndicator.textContent = `Encontrados: ${filteredCharacters.length}`;
    prevBtn.disabled = true;
    nextBtn.disabled = true;
}

function nextPage() {
    if (filteredCharacters.length > 0) return;
    
    currentPage++;
    const start = (currentPage - 1) * 20;
    const end = start + 20;
    displayCharacters(allCharacters.slice(start, end));
    
    pageIndicator.textContent = `Página ${currentPage}`;
    prevBtn.disabled = false;
    
    if (currentPage >= totalPages) {
        nextBtn.disabled = true;
    }
}

function prevPage() {
    if (filteredCharacters.length > 0) return;
    
    if (currentPage > 1) {
        currentPage--;
        const start = (currentPage - 1) * 20;
        const end = start + 20;
        displayCharacters(allCharacters.slice(start, end));
        
        pageIndicator.textContent = `Página ${currentPage}`;
        nextBtn.disabled = false;
        
        if (currentPage === 1) {
            prevBtn.disabled = true;
        }
    }
}

searchInput.addEventListener('input', (e) => {
    const query = e.target.value;
    if (query.length > 0) {
        currentPage = 1;
    }
    searchCharacters(query);
});

prevBtn.addEventListener('click', prevPage);
nextBtn.addEventListener('click', nextPage);
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

fetchAllCharacters();