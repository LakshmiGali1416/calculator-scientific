const display = document.getElementById('display');
const themeToggle = document.getElementById('themeToggle');
const clickSound = document.getElementById('clickSound');


themeToggle.addEventListener('change', () => {
  document.body.classList.toggle('light-theme');
  document.body.classList.toggle('dark-theme');
});

function append(value) {
  playClickSound();
  display.value += value;
}


function clearDisplay() {
  playClickSound();
  display.value = '';
}

function calculate() {
  try {
    playClickSound();
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}


function playClickSound() {
  clickSound.currentTime = 0;
  clickSound.play();
}


document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.', '(', ')'].includes(e.key)) {
    append(e.key);
  } else if (e.key === 'Enter') {
    calculate();
  } else if (e.key === 'Backspace') {
    display.value = display.value.slice(0, -1);
    playClickSound();
  }
});
