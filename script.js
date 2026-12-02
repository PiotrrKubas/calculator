const numberBtns = document.querySelectorAll('.numbers');
const operatorBtns = document.querySelectorAll('.operator');
const equalBtn = document.querySelector('.equal');
const backspaceBtn = document.querySelector('.backspace');
const clearBtn = document.querySelector('.clear');
const decimalBtn = document.querySelector('.decimal');
const toggleBtn = document.querySelector('.toggle');

const mainText = document.querySelector('.screen-main');
const secondaryText = document.querySelector('.screen-secondary');

let a = null;
let b = null;
let operator = null;

/*		EVENTS		*/
for (let i = 0; i < numberBtns.length; i++) {
	numberBtns[i].addEventListener('click', (Event) => {
		if (mainText.textContent.length < 11) {
			mainText.textContent += Event.target.id;
		}
	});
}

for (let i = 0; i < operatorBtns.length; i++) {
	operatorBtns[i].addEventListener('click', (Event) => {
		if (
			mainText.textContent.length > 0 &&
			secondaryText.textContent.length > 0
		) {
			b = Number(mainText.textContent);
			secondaryText.textContent = operate(a, b, operator);
			//console.log(a, b, operator, c);
			mainText.textContent = '';
			operator = '';
		} else if (
			Event.target.classList.contains('operator') &&
			mainText.textContent.length > 0
		) {
			operator = Event.target.id;
			a = Number(mainText.textContent);
			secondaryText.textContent = `${mainText.textContent}  ${operator}`;
			mainText.textContent = null;
		}
	});
}

equalBtn.addEventListener('click', (Event) => {
	if (mainText.textContent.length > 0 && secondaryText.textContent.length > 0) {
		b = Number(mainText.textContent);
		secondaryText.textContent = operate(a, b, operator);
		//console.log(a, b, operator, c);
		mainText.textContent = '';
		operator = '';
	}
});

backspaceBtn.addEventListener('click', (Event) => {
	mainText.textContent = mainText.textContent.slice(0, -1);
});

clearBtn.addEventListener('click', (Event) => {
	mainText.textContent = null;
	secondaryText.textContent = null;
	a = null;
	b = null;
	operator = null;
});

decimalBtn.addEventListener('click', (Event) => {
	if (!mainText.textContent.includes('.')) {
		mainText.textContent += '.';
	}
});

toggleBtn.addEventListener('click', (Event) => {
	if (!mainText.textContent.includes('-') && mainText.textContent.length < 11) {
		mainText.textContent = '-' + mainText.textContent;
	} else {
		mainText.textContent = mainText.textContent.replace('-', '');
	}
});

/*		CALCULATIONS		*/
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
function modulo(a, b) {
	return a % b;
}
function operate(a, b, operator) {
	let result = '';
	switch (operator) {
		case '+':
			result = add(a, b);
			break;
		case '-':
			result = a - b;
			break;
		case '*':
			result = multiply(a, b);
			break;
		case '/':
			result = divide(a, b);
			break;
		case '%':
			result = modulo(a, b);
			break;

		default:
			break;
	}
	return result;
}
