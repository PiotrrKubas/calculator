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
	// 1. oba puste -> nie rób nic
	// 2. main z liczba, second pusty -> przenies z main do second i dodaj operator
	// 3. main pusty, second z liczba i operatorem -> zmień operator
	// 4. main z liczbą, second z liczbą i operatorem -> wykonaj poprzedni operator, wynik zostaw w second z nowym operatorem
	// 5
	operatorBtns[i].addEventListener('click', (Event) => {
		// 1
		if (
			mainText.textContent.length == 0 &&
			secondaryText.textContent.length == 0
		) {
			alert('Please enter a numbers before operator');
		} else if (
			//2
			//	Event.target.classList.contains('operator') &&
			mainText.textContent.length > 0 &&
			secondaryText.textContent.length == 0
		) {
			operator = Event.target.id;
			a = Number(mainText.textContent);
			secondaryText.textContent = `${mainText.textContent}${operator}`;
			mainText.textContent = null;
		} else if (
			mainText.textContent.length == 0 &&
			secondaryText.textContent.length > 0
		) {
			const nextOperator = Event.target.id;
			secondaryText.textContent = operator
				? secondaryText.textContent.slice(0, -1) + nextOperator
				: secondaryText.textContent + nextOperator;
			operator = nextOperator;
		} else if (
			// 4
			mainText.textContent.length > 0 &&
			secondaryText.textContent.length > 0
		) {
			b = Number(mainText.textContent);
			const result = operate(a, b, operator);
			a = result;
			secondaryText.textContent = `${result}${Event.target.id}`;
			mainText.textContent = '';
			operator = Event.target.id;
		} else if (
			secondaryText.textContent.length > 0 &&
			!/[+\-*%/]/.test(secondaryText.textContent)
		) {
			secondaryText.textContent = `${secondaryText.textContent} + ${Event.target.id}`;
			operator = Event.target.id;
		}
	});
}

equalBtn.addEventListener('click', (Event) => {
	if (mainText.textContent.length > 0 && secondaryText.textContent.length > 0) {
		b = Number(mainText.textContent);
		const result = operate(a, b, operator);
		a = result;
		secondaryText.textContent = result;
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

toggleBtn.addEventListener('click', () => {
	if (!mainText.textContent || mainText.textContent === '-') return;
	if (mainText.textContent.startsWith('-')) {
		mainText.textContent = mainText.textContent.slice(1);
	} else if (mainText.textContent.length < 11) {
		mainText.textContent = '-' + mainText.textContent;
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
			if (b == 0) {
				const element = document.getElementById('calculator');
				element.remove();
				const img = new Image();
				img.src = 'meme.jpg';
				document.body.appendChild(img);
			}
			result = divide(a, b);
			break;
		case '%':
			result = modulo(a, b);
			break;

		default:
			break;
	}
	return Math.round((result + Number.EPSILON) * 100) / 100;
}
