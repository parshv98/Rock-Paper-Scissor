let userScore = 0;
let compScore = 0;
let currentLevel = "easy"; // default level

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const levelButtons = document.querySelectorAll(".difficulty-btn");
const resetBtn = document.querySelector("#reset-btn");
const themeToggle = document.querySelector("#theme-toggle");

// Sounds
const winSound = document.querySelector("#win-sound");
const loseSound = document.querySelector("#lose-sound");
const drawSound = document.querySelector("#draw-sound");
const clickSound = document.querySelector("#click-sound");

// Generate computer choice based on difficulty
const genCompChoice = (userChoice) => {
  const options = ["rock", "paper", "scissors"];
  if (currentLevel === "easy") {
    const random = Math.random();
    if (random < 0.7) {
      if (userChoice === "rock") return "scissors";
      if (userChoice === "paper") return "rock";
      if (userChoice === "scissors") return "paper";
    }
  } else if (currentLevel === "hard") {
    const random = Math.random();
    if (random < 0.7) {
      if (userChoice === "rock") return "paper";
      if (userChoice === "paper") return "scissors";
      if (userChoice === "scissors") return "rock";
    }
  }
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

// Draw
const drawGame = () => {
  msg.innerText = "It's a draw! Try again.";
  msg.style.backgroundColor = "#081b31";
  drawSound.play();
};

// Show Winner
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `🎉 You win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
    winSound.play();
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `😞 You lost! ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
    loseSound.play();
  }
};

// Main Game
const playGame = (userChoice) => {
  const compChoice = genCompChoice(userChoice);
  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

// Choice click listeners
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    clickSound.play();
    playGame(userChoice);
  });
});

// Difficulty level switching
levelButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    levelButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentLevel = btn.dataset.level;
    msg.innerText = `Difficulty set to ${currentLevel.toUpperCase()}`;
    msg.style.backgroundColor = "#1e3a8a";
    clickSound.play();
  });
});

// Reset
resetBtn.addEventListener("click", () => {
  userScore = 0;
  compScore = 0;
  userScorePara.innerText = userScore;
  compScorePara.innerText = compScore;
  msg.innerText = "Game reset! Play your move.";
  msg.style.backgroundColor = "#081b31";
  clickSound.play();
});

// Dark mode toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  clickSound.play();
  if (document.body.classList.contains("dark")) {
    themeToggle.innerText = "☀️ Light Mode";
  } else {
    themeToggle.innerText = "🌙 Dark Mode";
  }
});
