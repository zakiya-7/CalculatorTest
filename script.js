
document.addEventListener('DOMContentLoaded', () => {
  const display = document.querySelector('.display');
  const buttons = document.querySelectorAll('button');

  let currentInput = '';
  let operator = '';
  let previousInput = '';

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const value = button.textContent;

      if (!isNaN(value) || value === '.') {
        currentInput += value;
        display.textContent = currentInput;
      } else if (value === 'C') {
        currentInput = '';
        operator = '';
        previousInput = '';
        display.textContent = '0';
      } else if (value === '=') {
        if (currentInput && previousInput && operator) {
          display.textContent = calculate(previousInput, operator, currentInput);
          previousInput = display.textContent;
          currentInput = '';
          operator = '';
        }
      } else {
        if (currentInput) {
          previousInput = currentInput;
          currentInput = '';
        }
        operator = value;
      }
    });
  });

  function calculate(a, op, b) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (op) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '*':
        return a * b;
      case '/':
        return a / b;
      default:
        return b;
    }
  }
});
