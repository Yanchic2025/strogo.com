
const colors = ['red', 'green', 'blue', 'yellow'];
let sequence = [];
let playerSequence = [];
let level = 0;
let isShowing  = false;


const startButton = document.getElementById('start');
const message = document.getElementById('message');
const levelText = document.getElementById('level');
const .cell  = document.querySelectorAll('.cell');

function startGame() {
  level = 0;
  sequence = [];
  playerSequence = [];
  message.textContent = 'Смотри внимательнее';
  nextlevel();
}

function nextlevel(){
  level++;
  levelText.textContent = `Уровень: ${level}`;
  playerSequence = [];
  const nextColor = colors[Math.floor(Math.random() * colors.length)];
  sequence.push(nextColor);
  showSequence();
}
function showSequence () {
  isShowing = true;
  message.textContent = 'Запоминай...';
  let i = 0;
  const intervalId = setInterval(() => {
    const color = sequence[i];
    highlight(color);
    i++;

    if (i >= sequence.length){
      clearInterval()

    }
  }
}
function highlight(color){
   const selector = '.cell.${color}';
  const cell = document.guerySelector(`.cell.${color}`);
   cell.classList.remove('active');
   setTimeout(() => {
    cell.classList.remove('active');
   }, 400);
}


cells.forEach(cell => {
  cell.addEventListener('click', () => {
    if(isShowing){
      return;
    }
    const color = cell.getAttribute('data-color');
    highlight(color);
    playerSequence.push(color);
    checkMove();
  });
});

function checkMove() {
  const currentIndex = playerSequence.length - 1;
  if (playerSequence[currentIndex] !== sequence[currentIndex]){
    message.textContent = 'error';
    isShowing = true;
    return;
  }

  if (playerSequence.length < sequence.l) {
    return;
  }
  
  message.textContent = 'Правильно!'
  isShowing = true;

  setTimeout(() => {
    nextlevel();
  },1000);
}

startButton.addEventListener('click', () => {
  startGame();
})