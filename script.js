
 let calculator = {
    currentOperand: "",
    previousOperand: "",
    operation: undefined
  }
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operation]');
const equalsButton = document.querySelector('[data-equals]');
const allClearButton = document.querySelector('[data-all-clear]');
const previousOperandTextElement = document.querySelector('[data-previous-operand]');
const currentOperandTextElement = document.querySelector('[data-current-operand]');
const deleteNumber = document.querySelector('[data-clear]');

function updateDisplay(obj) {
  currentOperandTextElement.innerText = obj.currentOperand;
  previousOperandTextElement.innerText = obj.previousOperand;
}

function clear(obj)
{
	obj.currentOperand = '';
  	obj.previousOperand = '';
  	obj.operation = undefined;
}

function appendNumber(number,obj)
{
	obj.currentOperand = obj.currentOperand.concat(number);
}

function chooseOperation(op,obj) {

  if (!obj.operation && (obj.currentOperand === '' || obj.previousOperand !== '')) return
  if (obj.operation)
		computeOp(obj);
  obj.operation = op;
  obj.previousOperand = obj.previousOperand.concat(obj.currentOperand, obj.operation); 
  obj.currentOperand = "";
}

function computeOp(obj) {
 
	obj.previousOperand = obj.previousOperand.slice(0,obj.previousOperand.length - 1);
	let computation="";
	let prevOp = parseFloat(obj.previousOperand, 10);
	let currOp = parseFloat(obj.currentOperand, 10);
	if (isNaN(parseFloat(obj.previousOperand)) || isNaN(parseFloat(obj.currentOperand))) return
  switch (obj.operation) {
	case '+':
		computation = String(prevOp + currOp);
		break;
	case '-':
		computation = String(prevOp - currOp);
		break;
	case '*':	
		computation = String(prevOp * currOp);
		break;
	case '÷':
		computation = String(prevOp / currOp);
		break;
	default:
		return;
  }
  obj.currentOperand = "";
  obj.operation = undefined;
  obj.previousOperand = computation;
}

function compute(obj) {
 
	obj.previousOperand = obj.previousOperand.slice(0,obj.previousOperand.length - 1);
	let computation="";
	let prevOp = parseFloat(obj.previousOperand, 10);
	let currOp = parseFloat(obj.currentOperand, 10);
	if (isNaN(parseFloat(obj.previousOperand)) || isNaN(parseFloat(obj.currentOperand))) return
  switch (obj.operation) {
	case '+':
		computation = String(prevOp + currOp);
		break;
	case '-':
		computation = String(prevOp - currOp);
		break;
	case '*':	
		computation = String(prevOp * currOp);
		break;
	case '÷':
		computation = String(prevOp / currOp);
		break;
	default:
		return;
  }
  obj.currentOperand = computation;
  obj.operation = undefined;
  obj.previousOperand = "";
}

function deleteNb(obj)
{
	obj.currentOperand = obj.currentOperand.slice(0,obj.currentOperand.length - 1);
}

numberButtons.forEach(button => {
  button.addEventListener('click', () => {
    appendNumber(button.innerText,calculator)
    updateDisplay(calculator)
  })
})


operationButtons.forEach(button => {
  button.addEventListener('click', () => {
    chooseOperation(button.innerText,calculator)
    updateDisplay(calculator)
  })
})


equalsButton.addEventListener('click', () => {
  compute(calculator)
  updateDisplay(calculator)
})

deleteNumber.addEventListener('click', () => {
  deleteNb(calculator);
  updateDisplay(calculator)
})


allClearButton.addEventListener('click', button => {
  clear(calculator)
  updateDisplay(calculator)
})
/*appendNumber(6);
appendNumber(0);
appendNumber(3);
appendNumber(0);
chooseOperation("-");
appendNumber(4);
compute();
console.log(computation,previousOperand,currentOperand);
clear();
appendNumber(1);
chooseOperation('+');
appendNumber(1);
compute();
console.log(computation,previousOperand,currentOperand);*/
