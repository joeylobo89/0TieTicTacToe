// script.js

const cells = document.querySelectorAll('.cell');
const currentPlayerDisplay = document.getElementById('currentPlayer');
const resetBtn = document.getElementById('resetBtn');
const difficultySelect = document.getElementById('difficultySelect');

let board = Array(9).fill(null);
let currentPlayer = 'X';
let moveHistory = [];
let difficulty = 'hard'; // default

resetBtn.addEventListener('click', resetGame);
difficultySelect.addEventListener('change', () => {
  difficulty = difficultySelect.value;
  highlightNextRemovable();
});

cells.forEach(cell => {
  cell.addEventListener('click', () => handleMove(cell));
});

function handleMove(cell) {
  const index = parseInt(cell.dataset.index);
  if (board[index] !== null) return;

  // Remove first move if player has 3 already
  const playerMoves = moveHistory.filter(m => m.player === currentPlayer);
  if (playerMoves.length >= 3) {
    removeFirstMoveOfCurrentPlayer();
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add('taken', currentPlayer.toLowerCase());
  moveHistory.push({ player: currentPlayer, index });

  if (checkWin(currentPlayer)) {
    endGame(`${currentPlayer} wins! 🎉`);
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateCurrentPlayerDisplay();
  highlightNextRemovable(); // ← easy mode effect
}

function updateCurrentPlayerDisplay() {
  currentPlayerDisplay.textContent = `Player ${currentPlayer === 'X' ? '1' : '2'}'s turn`;
}

function checkWin(player) {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  return winPatterns.some(pattern =>
    pattern.every(i => board[i] === player)
  );
}

function endGame(message) {
  setTimeout(() => {
    alert(message);
    resetGame();
  }, 100);
}

function resetGame() {
  board.fill(null);
  moveHistory = [];
  currentPlayer = 'X';
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('taken', 'x', 'o', 'fading');
  });
  updateCurrentPlayerDisplay();
  highlightNextRemovable();
}

function removeFirstMoveOfCurrentPlayer() {
  const firstMove = moveHistory.find(move => move.player === currentPlayer);
  if (firstMove) {
    board[firstMove.index] = null;
    moveHistory = moveHistory.filter(m => m !== firstMove);
    console.log(`Removed ${currentPlayer}'s oldest move at index ${firstMove.index}`);
    updateBoardUI();
  }
}

function updateBoardUI() {
  cells.forEach((cell, index) => {
    const value = board[index];
    cell.textContent = value || '';
    cell.classList.remove('taken', 'x', 'o', 'fading');
    if (value) {
      cell.classList.add('taken', value.toLowerCase());
    }
  });
}

function highlightNextRemovable() {
  // Clear all fading
  cells.forEach(cell => cell.classList.remove('fading'));

  if (difficulty === 'easy') {
    const playerMoves = moveHistory.filter(m => m.player === currentPlayer);
    if (playerMoves.length >= 3) {
      const index = playerMoves[0].index;
      cells[index].classList.add('fading');
    }
  }
}
