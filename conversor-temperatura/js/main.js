const valueInput = document.getElementById('value-input');
const fromUnit = document.getElementById('from-unit');
const toUnit = document.getElementById('to-unit');
const swapBtn = document.getElementById('swap-btn');
const convertBtn = document.getElementById('convert-btn');
const resultDiv = document.getElementById('result');
const resultValue = document.getElementById('result-value');
const resultFormula = document.getElementById('result-formula');

function celsiusToFahrenheit(c) {
    return (c * 9/5) + 32;
}

function celsiusToKelvin(c) {
    return c + 273.15;
}

function fahrenheitToCelsius(f) {
    return (f - 32) * 5/9;
}

function fahrenheitToKelvin(f) {
    return (f - 32) * 5/9 + 273.15;
}

function kelvinToCelsius(k) {
    return k - 273.15;
}

function kelvinToFahrenheit(k) {
    return (k - 273.15) * 9/5 + 32;
}

function convert() {
    const value = parseFloat(valueInput.value);
    
    if (isNaN(value)) {
        alert('Por favor, ingresa un valor numérico válido.');
        return;
    }
    
    const from = fromUnit.value;
    const to = toUnit.value;
    let result;
    let formula;
    
    if (from === to) {
        result = value;
        formula = `${value} ${getUnitSymbol(from)} = ${result.toFixed(2)} ${getUnitSymbol(to)}`;
    } else if (from === 'celsius' && to === 'fahrenheit') {
        result = celsiusToFahrenheit(value);
        formula = `(${value}°C × 9/5) + 32 = ${result.toFixed(2)}°F`;
    } else if (from === 'celsius' && to === 'kelvin') {
        result = celsiusToKelvin(value);
        formula = `${value}°C + 273.15 = ${result.toFixed(2)} K`;
    } else if (from === 'fahrenheit' && to === 'celsius') {
        result = fahrenheitToCelsius(value);
        formula = `(${value}°F - 32) × 5/9 = ${result.toFixed(2)}°C`;
    } else if (from === 'fahrenheit' && to === 'kelvin') {
        result = fahrenheitToKelvin(value);
        formula = `(${value}°F - 32) × 5/9 + 273.15 = ${result.toFixed(2)} K`;
    } else if (from === 'kelvin' && to === 'celsius') {
        result = kelvinToCelsius(value);
        formula = `${value} K - 273.15 = ${result.toFixed(2)}°C`;
    } else if (from === 'kelvin' && to === 'fahrenheit') {
        result = kelvinToFahrenheit(value);
        formula = `(${value} K - 273.15) × 9/5 + 32 = ${result.toFixed(2)}°F`;
    }
    
    resultValue.textContent = `${result.toFixed(2)} ${getUnitSymbol(to)}`;
    resultFormula.textContent = formula;
    resultDiv.classList.remove('hidden');
}

function getUnitSymbol(unit) {
    switch(unit) {
        case 'celsius': return '°C';
        case 'fahrenheit': return '°F';
        case 'kelvin': return 'K';
    }
}

function swapUnits() {
    const temp = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = temp;
    
    if (resultDiv.classList.contains('hidden') === false) {
        convert();
    }
}

convertBtn.addEventListener('click', convert);
swapBtn.addEventListener('click', swapUnits);

valueInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convert();
    }
});

fromUnit.addEventListener('change', () => {
    if (!resultDiv.classList.contains('hidden')) {
        convert();
    }
});

toUnit.addEventListener('change', () => {
    if (!resultDiv.classList.contains('hidden')) {
        convert();
    }
});