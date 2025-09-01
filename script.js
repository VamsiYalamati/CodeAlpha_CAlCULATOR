function append(val) {
  document.getElementById('display').value += val;
}

function calculate() {
  let expr = document.getElementById('display').value;
  try {
    document.getElementById('display').value = eval(expr);
  } catch (e) {
    document.getElementById('display').value = "Error";
  }
}

function clearDisplay() {
  document.getElementById('display').value = '';
}

document.addEventListener('keydown', function(event) {
  const allowed = '0123456789.+-*/';
  if (allowed.includes(event.key)) {
    append(event.key);
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    calculate();
  }
  if (event.key === 'Backspace') {
    event.preventDefault();
    let d = document.getElementById('display');
    d.value = d.value.slice(0, -1);
  }
  if (event.key.toLowerCase() === 'c') {
    clearDisplay();
  }
});
