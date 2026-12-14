const MAX_ATTEMPTS = 10;

let targetNumber = generateRandomTarget();
let previousGuesses = [];
let attemptsUsed = 0;
let isGameActive = true;

const input = document.getElementById("guessInput");
const actionBtn = document.getElementById("submitBtn");
const prevEl = document.getElementById("previousGuesses");
const remainingEl = document.getElementById("remainingCount");
const feedbackEl = document.getElementById("feedback");

function generateRandomTarget() {
  return Math.floor(Math.random() * 100) + 1;
}

function setFeedback(message) {
  feedbackEl.textContent = message;
}

function handleGuess() {
  const guess = Number.parseInt(input.value, 10);

  if (!Number.isInteger(guess) || guess < 1 || guess > 100 || String(input.value).trim() !== String(guess)) {
    setFeedback("Please enter a whole number between 1 and 100.");
    input.value = "";
    input.focus();
    return;
  }

  previousGuesses.push(guess);
  attemptsUsed += 1;
  prevEl.textContent = previousGuesses.join(", ");
  remainingEl.textContent = String(MAX_ATTEMPTS - attemptsUsed);

  if (guess === targetNumber) {
    setFeedback(`You guessed it right! (${targetNumber})`);
    endGame();
  } else if (attemptsUsed >= MAX_ATTEMPTS) {
    setFeedback(`Game Over! The number was ${targetNumber}.`);
    endGame();
  } else if (guess < targetNumber) {
    setFeedback("Too Low — try a higher number.");
  } else {
    setFeedback("Too High — try a lower number.");
  }

  input.value = "";
  if (isGameActive) {
    input.focus();
  }
}

function endGame() {
  isGameActive = false;
  input.readOnly = true;
  actionBtn.textContent = "Play Again";
}

function resetGame() {
  targetNumber = generateRandomTarget();
  previousGuesses = [];
  attemptsUsed = 0;
  isGameActive = true;

  prevEl.textContent = "—";
  remainingEl.textContent = String(MAX_ATTEMPTS);
  setFeedback("");

  input.readOnly = false;
  input.value = "";
  actionBtn.textContent = "Submit Guess";
  input.focus();
}

actionBtn.addEventListener("click", () => {
  if (isGameActive) {
    handleGuess();
  } else {
    resetGame();
  }
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    if (isGameActive) {
      handleGuess();
    } else {
      resetGame();
    }
  }
});
