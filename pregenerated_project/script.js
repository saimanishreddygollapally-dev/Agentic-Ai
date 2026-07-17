// Tic Tac Toe Game Logic

// Constants for players
const PLAYER_X = 'X';
const PLAYER_O = 'O';

// Game state
let board = Array(9).fill(null);
let currentPlayer = PLAYER_X;
let gameActive = true; // flag to disable input after game over

// Cache DOM elements
const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');

// Render the board based on the `board` array
function renderBoard() {
  const cells = boardEl.querySelectorAll('.cell');
  cells.forEach((cell, i) => {
    const value = board[i];
    cell.textContent = value ? value : '';
    cell.classList.toggle('x', value === PLAYER_X);
    cell.classList.toggle('o', value === PLAYER_O);
  });
}

// Update status message; `isWin` toggles win styling
function updateStatus(message, isWin = false) {
  statusEl.textContent = message;
  if (isWin) {
    statusEl.classList.add('win');
  } else {
    statusEl.classList.remove('win');
  }
}

// Win detection
function checkWin() {
  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]; // return winning player symbol
    }
  }
  return null;
}

// Draw detection
function checkDraw() {
  return board.every(cell => cell !== null);
}

// Enable or disable cell click listeners based on game state
function setCellsEnabled(enabled) {
  const cells = boardEl.querySelectorAll('.cell');
  cells.forEach(cell => {
    if (enabled) {
      cell.removeAttribute('disabled');
    } else {
      cell.setAttribute('disabled', 'true');
    }
  });
}

// Handle a move on a cell (click or keyboard activation)
function handleCellAction(index) {
  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  renderBoard();

  const winner = checkWin();
  if (winner) {
    updateStatus(`${winner} wins!`, true);
    gameActive = false;
    setCellsEnabled(false);
    return;
  }

  if (checkDraw()) {
    updateStatus('Draw!');
    gameActive = false;
    setCellsEnabled(false);
    return;
  }

  // Switch player
  currentPlayer = currentPlayer === PLAYER_X ? PLAYER_O : PLAYER_X;
  updateStatus(`${currentPlayer}'s turn`);
}

// Click event handler
function handleCellClick(event) {
  const index = Number(event.target.dataset.index);
  handleCellAction(index);
}

// Keyboard accessibility: activate on Enter or Space when cell is focused
function handleCellKeydown(event) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    const index = Number(event.target.dataset.index);
    handleCellAction(index);
  }
}

// Reset the game to initial state
function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = PLAYER_X;
  gameActive = true;
  renderBoard();
  updateStatus(`${currentPlayer}'s turn`);
  setCellsEnabled(true);
}

// Initialization: attach listeners and render initial UI
function init() {
  const cells = boardEl.querySelectorAll('.cell');
  cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
    cell.addEventListener('keydown', handleCellKeydown);
  });
  resetBtn.addEventListener('click', resetGame);
  renderBoard();
  updateStatus(`${currentPlayer}'s turn`);
}

// Expose reset for debugging if needed
window.resetGame = resetGame;

// Run init after DOM is ready (script is deferred, so DOM is already parsed)
init();
