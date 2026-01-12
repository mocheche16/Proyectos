// Variable global para el selector de página (asume la existencia de <select id="pagina">)
const paginaSelect = document.getElementById('pagina');

// 1. Llenar el selector de paginación (Se asumen 42 páginas totales, como indica el bucle)
for (let i = 1; i <= 42; i++) {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = i;
    paginaSelect.appendChild(option);
}

// 2. Event Listener para el cambio de página (Llama a la función que está definida más abajo)
paginaSelect.addEventListener('change', (e) => {
    apiRickMorty(e.target.value);
});

// 3. Llamada inicial (Funciona gracias al Hoisting de la declaración 'function')
apiRickMorty(1);

// 4. DEFINICIÓN DE LA FUNCIÓN USANDO 'FUNCTION' (Mantiene la función al final y la hace accesible)
async function apiRickMorty(pagina) {
    // Construye la URL con el número de página
    const URL = `https://rickandmortyapi.com/api/character?page=${pagina}`;

    // Selecciona el contenedor de resultados (asume la existencia de <div id="resultado">)
    const divRes = document.querySelector('#resultado');
    
    // Muestra mensaje de carga mientras se espera la respuesta
    divRes.innerHTML = '<p class="text-center text-muted">Cargando...</p>'; 

    try {
        const response = await fetch(URL);
        const data = await response.json();
        
        // Limpia el contenedor para inyectar los nuevos resultados
        divRes.innerHTML = ''; 
        
        // La API devuelve los personajes en data.results
        data.results.forEach((item) => {
            const divItem = document.createElement('div');
            // Clases y estilos de Bootstrap (como se ve en la imagen)
            divItem.className = 'card'; 
            divItem.style.width = '18rem'; 
            
            // Inyecta el HTML de la tarjeta
            divItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="card-img-top">
                <div class="card-body">
                    <h2 class="card-title">${item.name}</h2>
                    <p class="card-text">${item.gender}</p>
                    <p class="card-text">${item.status}</p>
                    <p class="card-text">${item.species}</p>
                    <p class="card-text">${item.type || 'N/A'}</p> 
                </div>
            `;
            
            divRes.appendChild(divItem);
        });

    } catch (error) {
        console.error('Error al obtener los datos de la API:', error);
        divRes.innerHTML = '<p style="color: red;" class="text-center">Error al cargar personajes. Intente nuevamente.</p>';
    }
}