const form = document.getElementById('imc-form');
const resultado = document.getElementById('resultado');
const imcNumero = document.getElementById('imc-numero');
const imcCategoria = document.getElementById('imc-categoria');
const barFill = document.getElementById('bar-fill');
const imcDescripcion = document.getElementById('imc-descripcion');
const historial = document.getElementById('historial');
const clearHistorial = document.getElementById('clear-historial');

function obtenerCategoria(imc) {
    if (imc < 18.5) return { nombre: 'Bajo peso', color: '#3b82f6', descripcion: 'Tu peso está por debajo del rango saludable. Considera consultar a un profesional de la salud.' };
    if (imc < 25) return { nombre: 'Peso normal', color: '#10b981', descripcion: '¡Excelente! Tu peso está dentro del rango saludable para tu altura.' };
    if (imc < 30) return { nombre: 'Sobrepeso', color: '#f59e0b', descripcion: 'Tu peso está ligeramente por encima del rango saludable. Un poco de actividad física podría ayudar.' };
    if (imc < 35) return { nombre: 'Obesidad grado I', color: '#f97316', descripcion: 'Considera adoptar hábitos más saludables. Consulta con un profesional de la salud.' };
    if (imc < 40) return { nombre: 'Obesidad grado II', color: '#ef4444', descripcion: 'Es importante buscar orientación profesional para mejorar tu salud.' };
    return { nombre: 'Obesidad grado III', color: '#dc2626', descripcion: 'Te recomendamos consultar con un profesional de la salud lo antes posible.' };
}

function obtenerPosicionBarra(imc) {
    const min = 16;
    const max = 40;
    const porcentaje = Math.min(Math.max((imc - min) / (max - min), 0), 1) * 100;
    return `${porcentaje}%`;
}

function calcularIMC(e) {
    e.preventDefault();
    
    const alturaCm = parseFloat(document.getElementById('altura').value);
    const peso = parseFloat(document.getElementById('peso').value);
    
    if (!alturaCm || !peso || alturaCm <= 0 || peso <= 0) {
        alert('Por favor, ingresa valores válidos para altura y peso.');
        return;
    }
    
    const alturaM = alturaCm / 100;
    const imc = peso / (alturaM * alturaM);
    const imcRedondeado = imc.toFixed(1);
    const categoria = obtenerCategoria(imc);
    
    imcNumero.textContent = imcRedondeado;
    imcCategoria.textContent = categoria.nombre;
    imcCategoria.style.backgroundColor = categoria.color;
    barFill.style.left = obtenerPosicionBarra(imc);
    imcDescripcion.textContent = categoria.descripcion;
    
    resultado.classList.remove('hidden');
    
    guardarHistorial(imcRedondeado, categoria.nombre, new Date().toLocaleDateString());
}

function guardarHistorial(imc, categoria, fecha) {
    let historialData = JSON.parse(localStorage.getItem('historialIMC')) || [];
    historialData.unshift({ imc, categoria, fecha });
    if (historialData.length > 10) historialData = historialData.slice(0, 10);
    localStorage.setItem('historialIMC', JSON.stringify(historialData));
    mostrarHistorial();
}

function mostrarHistorial() {
    const historialData = JSON.parse(localStorage.getItem('historialIMC')) || [];
    
    if (historialData.length === 0) {
        historial.innerHTML = '<p class="historial-vacio">No hay registros aún</p>';
        return;
    }
    
    historial.innerHTML = historialData.map(item => `
        <div class="historial-item">
            <span class="fecha">${item.fecha}</span>
            <span class="valor">IMC: ${item.imc} (${item.categoria})</span>
        </div>
    `).join('');
}

function limpiarHistorial() {
    localStorage.removeItem('historialIMC');
    mostrarHistorial();
}

form.addEventListener('submit', calcularIMC);
clearHistorial.addEventListener('click', limpiarHistorial);
mostrarHistorial();