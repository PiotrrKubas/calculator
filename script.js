let a = 0;
let b = 0;
let operator;
let mainValue = 0;

document.querySelector('.screen-main').textContent = 9999999999;
document.querySelector('.screen-secondary').textContent = 9999999999;

function add(a, b) {
	return a + b;
}
function subtract(a, b) {
	return a - b;
}
function multiply(a, b) {
	return a * b;
}
function divide(a, b) {
	return a / b;
}
function operate(a, b, operator) {
	switch (operator) {
		case '+':
			add(a, b);
			break;
		case '-':
			subtract(a, b);
			break;
		case '*':
			multiply(a, b);
			break;
		case '/':
			divide(a, b);
			break;

		default:
			break;
	}
}
