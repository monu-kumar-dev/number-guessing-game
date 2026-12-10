const guessNumber = document.getElementById("guess-input");
const submitBtn = document.getElementById("submit-btn");
const feedback = document.getElementById("feedback");
const attempts = document.getElementById("attempts");
const previousGuess = document.getElementById("previous-guess");
const restartBtn = document.getElementById("restart-btn");

let randomNumber = Math.floor(Math.random() * 100) + 1;

let attemptsCounter = 0;

const checkGuess = () => {
  const guessValue = Number(guessNumber.value);

  if (guessValue <= 0 || guessValue > 100) {
    feedback.innerHTML = "Invalid number Entered.";
    return;
  }

  previousGuess.innerText = guessValue;
  guessNumber.value = "";

  if (guessValue === randomNumber) {
    feedback.innerHTML = "Correct";
    submitBtn.disabled = true;
    guessNumber.disabled = true;
  } else if (guessValue > randomNumber) {
    feedback.innerText = "Too high";
  } else if (guessValue < randomNumber) {
    feedback.innerText = "Too low";
  }
  attemptsCounter += 1;
  attempts.innerText = attemptsCounter;
};

submitBtn.addEventListener("click", checkGuess);
guessNumber.addEventListener("keydown", (event) => {
  //   console.log(event);
  if (event.key === "Enter") {
    checkGuess();
  }
});

const playAgain = () => {
  submitBtn.disabled = false;
  guessNumber.disabled = false;
  randomNumber = Math.floor(Math.random() * 100) + 1;
  guessNumber.value = "";
  attemptsCounter = 0;
  attempts.innerText = attemptsCounter;
  previousGuess.innerText = "--";
  feedback.innerText = "Your feedback will appear here.";
};

restartBtn.addEventListener("click", playAgain);
