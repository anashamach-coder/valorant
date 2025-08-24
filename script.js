const target = document.getElementById("target");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");

let score = 0;
let timeLeft = 30;
let gameRunning = true;

function moveTarget() {
  const game = document.getElementById("game");
  const gameWidth = game.offsetWidth;
  const gameHeight = game.offsetHeight;

  const x = Math.random() * (gameWidth - 50);
  const y = Math.random() * (gameHeight - 50);

  target.style.left = x + "px";
  target.style.top = y + "px";
}

target.addEventListener("click", (e) => {
  if (!gameRunning) return;
  score++;
  scoreEl.textContent = score;
  moveTarget();
  e.stopPropagation(); // Prevent game click from reducing score
});

document.getElementById("game").addEventListener("click", () => {
  if (!gameRunning) return;
  score = Math.max(0, score - 1); // Missed shot penalty
  scoreEl.textContent = score;
});

function startGame() {
  moveTarget();
  const countdown = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(countdown);
      gameRunning = false;
      alert("Time's up! Final Score: " + score);
    }
  }, 1000);
}

startGame();
