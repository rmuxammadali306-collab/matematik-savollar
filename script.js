const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const resultScreen = document.getElementById('resultScreen');
const gradeButtons = document.querySelectorAll('.grade');
const questionElement = document.getElementById('question');
const answerInput = document.getElementById('answer');
const messageElement = document.getElementById('message');
const scoreElement = document.getElementById('score');
const timeElement = document.getElementById('time');
const progressElement = document.getElementById('progress');

let grade = 2;
let score = 0;
let timeLeft = 60;
let correctAnswer = 0;
let questionNumber = 0;
let timer = null;
let finished = false;

gradeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    gradeButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    grade = Number(button.dataset.grade);
  });
});

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeQuestion() {
  let a;
  let b;
  let operator;

  if (grade === 2) {
    operator = Math.random() < 0.5 ? '+' : '-';
    a = randomInt(10, 50);
    b = randomInt(1, 20);
  } else if (grade === 3) {
    const operators = ['+', '-', '×'];
    operator = operators[randomInt(0, operators.length - 1)];
    a = randomInt(10, 99);
    b = operator === '×' ? randomInt(2, 9) : randomInt(2, 40);
  } else {
    const operators = ['+', '-', '×', '÷'];
    operator = operators[randomInt(0, operators.length - 1)];
    a = randomInt(20, 100);
    b = randomInt(2, 12);
  }

  if (operator === '-' && a < b) {
    [a, b] = [b, a];
  }

  if (operator === '÷') {
    a = a * b;
  }

  if (operator === '+') correctAnswer = a + b;
  if (operator === '-') correctAnswer = a - b;
  if (operator === '×') correctAnswer = a * b;
  if (operator === '÷') correctAnswer = a / b;

  questionElement.textContent = `${a} ${operator} ${b} = ?`;
  answerInput.value = '';
  messageElement.textContent = '';
  answerInput.focus();
}

function startGame() {
  score = 0;
  timeLeft = 60;
  questionNumber = 0;
  finished = false;

  scoreElement.textContent = '0';
  timeElement.textContent = '60';
  progressElement.style.width = '0%';

  startScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');

  clearInterval(timer);
  makeQuestion();

  timer = setInterval(() => {
    timeLeft--;
    timeElement.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function checkAnswer() {
  if (finished) return;

  const value = answerInput.value.trim();
  if (!value) {
    messageElement.textContent = 'Javobni kiriting!';
    messageElement.style.color = '#a65d00';
    return;
  }

  questionNumber++;
  progressElement.style.width = `${Math.min(questionNumber * 10, 100)}%`;

  if (Number(value) === correctAnswer) {
    score += 10;
    messageElement.textContent = '✅ To‘g‘ri!';
    messageElement.style.color = '#15803d';
  } else {
    messageElement.textContent = `❌ Xato! Javob: ${correctAnswer}`;
    messageElement.style.color = '#c0392b';
  }

  scoreElement.textContent = score;
  setTimeout(makeQuestion, 650);
}

function endGame() {
  if (finished) return;
  finished = true;
  clearInterval(timer);

  gameScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  document.getElementById('finalScore').textContent = score;

  let comment = 'Yana mashq qiling — natija yaxshilanadi!';
  if (score >= 100) comment = 'Ajoyib natija! Siz matematik ustasiz! 🥳';
  else if (score >= 50) comment = 'Juda yaxshi! Shunday davom eting! 💪';

  document.getElementById('comment').textContent = comment;
}

document.getElementById('startButton').addEventListener('click', startGame);
document.getElementById('checkButton').addEventListener('click', checkAnswer);
document.getElementById('againButton').addEventListener('click', startGame);

answerInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') checkAnswer();
});
