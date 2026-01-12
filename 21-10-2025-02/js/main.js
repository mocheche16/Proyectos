const URL = 'https://jsonplaceholder.typicode.com/users';
// Selecciona el cuerpo de la tabla por su ID
const response = document.querySelector('#response');

// Ejecuta la función callAPI() una vez que la estructura HTML esté completamente cargada.
document.addEventListener('DOMContentLoaded', callAPI);

function callAPI() {
  // Realiza la petición a la API
  fetch(URL)
    // 1. Convierte la respuesta a formato JSON
    .then(resp => resp.json())
    // 2. Llama a showData con los datos ya parseados
    .then((data) => showData(data))
    // 3. Captura cualquier error en la cadena de promesas
    .catch((error) => {
      console.error('Error al obtener los datos:', error);
      // Muestra un mensaje de error estilizado con Bootstrap
      response.innerHTML = '<tr><td colspan="5" class="text-danger fw-bold text-center">¡Error al cargar la información! Por favor, inténtelo de nuevo.</td></tr>';
    })
}

function showData(dt) {
  // **OPTIMIZACIÓN:** Limpia el contenido actual del <tbody> (que podría contener "Cargando datos...")
  response.innerHTML = '';
  
  // Itera sobre el arreglo de usuarios (dt)
  dt.forEach((item) => {
    // Crea un nuevo elemento <tr> (fila de tabla)
    const row = document.createElement('tr');

    // Rellena el HTML de la fila con los datos del usuario (item)
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.username}</td>
      <td>${item.email}</td>
      <td><a href="http://${item.website}" target="_blank">${item.website}</a></td>
      <td>${item.address.city}</td>
    `;
    
    // Añade la fila a la tabla (elemento con id="response")
    response.appendChild(row);
  });
}