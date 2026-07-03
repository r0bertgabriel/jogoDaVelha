const cells = [...document.querySelectorAll(".cell")];
const statusText = document.querySelector("#status");
const statusDot = document.querySelector(".status-dot");
const roundNumber = document.querySelector("#round-number");
const scoreXElement = document.querySelector("#score-x");
const scoreOElement = document.querySelector("#score-o");
const scoreDrawElement = document.querySelector("#score-draw");
const restartRoundButton = document.querySelector("#restart-round");
const newGameButton = document.querySelector("#new-game");

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameIsActive = true;
let round = 1;
let score = { X: 0, O: 0, draw: 0 };

function getWinningCombination() {
  return winningCombinations.find(([a, b, c]) => {
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function updateTurnStatus() {
  const playerNumber = currentPlayer === "X" ? "1" : "2";
  statusText.innerHTML = `Vez de <strong>Jogador ${playerNumber}</strong>`;
  statusDot.classList.toggle("player-o", currentPlayer === "O");
}

function finishRound(winningCombination) {
  gameIsActive = false;
  cells.forEach((cell) => {
    cell.disabled = true;
  });

  if (winningCombination) {
    winningCombination.forEach((index) => cells[index].classList.add("winner"));
    score[currentPlayer] += 1;
    const playerNumber = currentPlayer === "X" ? "1" : "2";
    statusText.innerHTML = `<strong>Jogador ${playerNumber}</strong> venceu!`;
    statusDot.classList.toggle("player-o", currentPlayer === "O");
  } else {
    score.draw += 1;
    statusText.innerHTML = "<strong>Deu velha!</strong>";
    statusDot.classList.remove("player-o");
  }

  updateScoreboard();
}

function playCell(cell) {
  const index = Number(cell.dataset.index);
  if (!gameIsActive || board[index]) return;

  board[index] = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.setAttribute(
    "aria-label",
    `Casa ${index + 1}, marcada com ${currentPlayer === "X" ? "cruz" : "círculo"}`,
  );

  const winningCombination = getWinningCombination();
  if (winningCombination) {
    finishRound(winningCombination);
    return;
  }

  if (board.every(Boolean)) {
    finishRound(null);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateTurnStatus();
}

function resetBoard({ advanceRound = false } = {}) {
  if (advanceRound) round += 1;

  board = Array(9).fill("");
  currentPlayer = round % 2 === 0 ? "O" : "X";
  gameIsActive = true;
  roundNumber.textContent = String(round).padStart(2, "0");

  cells.forEach((cell, index) => {
    cell.className = "cell";
    cell.disabled = false;
    cell.setAttribute("aria-label", `Casa ${index + 1}`);
  });

  updateTurnStatus();
}

function updateScoreboard() {
  scoreXElement.textContent = score.X;
  scoreOElement.textContent = score.O;
  scoreDrawElement.textContent = score.draw;
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => playCell(cell));
});

restartRoundButton.addEventListener("click", () => resetBoard());
newGameButton.addEventListener("click", () => resetBoard({ advanceRound: true }));

updateTurnStatus();
