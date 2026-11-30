const buttons = document.querySelectorAll('.buttons');
const mainText = document.querySelector('.screen-main');
const secondaryText = document.querySelector('.screen-secondary');
let a = 0;
let b = 0;
let operator;
let mainValue = 0;

for (let i = 0; i < buttons.length; i++) {
	buttons[i].addEventListener('click', (Event) => {
		if (
			Event.target.classList.contains('numbers') &&
			mainText.textContent.length < 11
		) {
			mainText.textContent += Event.target.id;
		}
	});
}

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
