const display = document.getElementById('display');
let currentOp = '';
let firstOperand = null; // num1
let secondOperand = null; // num2

const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const clearButton = document.getElementById('clear');
const equalsButton = document.getElementById('equals');

numberButtons.forEach(btn => btn.addEventListener('click', () => {
    if (secondOperand) {
        display.value = btn.dataset.num;
        secondOperand = false;
    } else {
        display.value = display.value === '' || display.value === '0' ? btn.dataset.num : display.value + btn.dataset.num;
    }
}));


operatorButtons.forEach(btn => btn.addEventListener('click', () => {
    const op = btn.dataset.op;
    if (firstOperand === null) {
        firstOperand = parseFloat(display.value);
    } else if (!secondOperand) {
        firstOperand = calculate(firstOperand, parseFloat(display.value), currentOp);
        display.value = firstOperand;
    }
    currentOp = op;
    secondOperand = true;

}));

equalsButton.addEventListener('click', () => {
    if(currentOp){
        display.value = calculate(firstOperand, parseFloat(display.value), currentOp);
        currentOp = '';
        firstOperand = null;
        secondOperand= true;
    }
});

clearButton.addEventListener('click', () => {
    display.value = '';
    firstOperand = null;
    currentOp = null;
    secondOperand = true;
});

function calculate(a, b, op){
    switch(op){
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? 'Error': a / b;
        default : return b;

    }
}