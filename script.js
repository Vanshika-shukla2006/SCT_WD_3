const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const playerModeBtn = document.getElementById('playerMode');
const computerModeBtn = document.getElementById('computerMode');

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let vsComputer = false;

// Winning combinations
const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

function startGame(mode) {
  board.fill("");
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("taken");
  });
  currentPlayer = "X";
  gameActive = true;
  vsComputer = (mode === "computer");
  statusText.textContent = vsComputer 
    ? "You (X) vs Computer (O). Your turn!" 
    : "Player X's turn";
}

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (!gameActive || board[index] !== "") return;

  makeMove(index, currentPlayer);

  if (vsComputer && gameActive) {
    setTimeout(computerMove, 500); // Delay for realism
  }
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;
  cells[index].classList.add("taken");
  checkWinner();
  currentPlayer = (currentPlayer === "X") ? "O" : "X";
  if (gameActive && !vsComputer) {
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function computerMove() {
  let availableCells = board
    .map((val, i) => val === "" ? i : null)
    .filter(i => i !== null);
  
  const randomIndex = availableCells[Math.floor(Math.random() * availableCells.length)];
  makeMove(randomIndex, "O");
  if (gameActive) statusText.textContent = "Your turn!";
}

function checkWinner() {
  let winner = null;

  winPatterns.forEach(pattern => {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      winner = board[a];
    }
  });

  if (winner) {
    statusText.textContent = `Player ${winner} wins!`;
    gameActive = false;
  } else if (!board.includes("")) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
  }
}

resetBtn.addEventListener('click', () => {
  startGame(vsComputer ? "computer" : "player");
});

playerModeBtn.addEventListener('click', () => startGame("player"));
computerModeBtn.addEventListener('click', () => startGame("computer"));

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
