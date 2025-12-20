// Tic-Tac-Toe with rolling deletion of the opponent's oldest move
const cells = Array.from(document.querySelectorAll(".cell"));
const board = Array(9).fill(null); // null | 'X' | 'O'
let currentPlayer = "X";
let gameActive = true;
const moves = { X: [], O: [] }; // ordered indices per player

const winCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function renderCell(idx) {
  const val = board[idx];
  const el = cells[idx];
  el.textContent = val ? val : "";
  el.classList.toggle("x", val === "X");
  el.classList.toggle("o", val === "O");
}

function updateTurnUI() {
  // simple title update; adapt if you add a status element in HTML
  document.title = gameActive
    ? `Tic-Tac-Toe — ${currentPlayer}'s turn`
    : "Tic-Tac-Toe";
}

function showWinner(player) {
  gameActive = false;
  // highlight winning cells
  const combo = winCombos.find((c) => c.every((i) => board[i] === player));
  if (combo) combo.forEach((i) => cells[i].classList.add("win"));
  setTimeout(() => alert(`${player} wins!`), 50);
}

function checkWin(player) {
  return winCombos.some((c) => c.every((i) => board[i] === player));
}

function handleCellClick(e) {
  if (!gameActive) return;
  const idx = cells.indexOf(e.currentTarget);
  if (idx === -1) return;
  if (board[idx] !== null) return; // occupied

  // place mark
  board[idx] = currentPlayer;
  moves[currentPlayer].push(idx);
  renderCell(idx);

  // check win immediately
  if (checkWin(currentPlayer)) {
    showWinner(currentPlayer);
    return;
  }

  // after a successful non-winning move, delete opponent's oldest move
  const opponent = currentPlayer === "X" ? "O" : "X";
  if (moves[opponent].length >= 3) {
    const removedIdx = moves[opponent].shift();
    // clear board and UI for that cell
    board[removedIdx] = null;
    renderCell(removedIdx);
  }

  // switch player
  currentPlayer = opponent;
  updateTurnUI();
}

function resetGame() {
  for (let i = 0; i < 9; i++) {
    board[i] = null;
    renderCell(i);
    cells[i].classList.remove("win");
  }
  moves.X.length = 0;
  moves.O.length = 0;
  currentPlayer = "X";
  gameActive = true;
  updateTurnUI();
}

// attach listeners
cells.forEach((c) => c.addEventListener("click", handleCellClick));

// expose reset for debugging (call from console)
window.resetGame = resetGame;

updateTurnUI();
