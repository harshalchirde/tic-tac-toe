/**
 * TIC TAC TOE — script.js
 * Production-ready, modular, zero-dependency game logic
 * Author: Harshal Chirde
 */

/* ============================================================
   CONSTANTS
   ============================================================ */

/** All winning index combinations on a 3×3 board */
const WIN_PATTERNS = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // center column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal ↘
  [2, 4, 6], // diagonal ↙
];

/* ============================================================
   STATE
   ============================================================ */

/** Mutable game state — single source of truth */
const state = {
  board: Array(9).fill(null), // null | "X" | "O"
  currentPlayer: "X",
  gameOver: false,
  scores: { X: 0, O: 0, draw: 0 },
};

/* ============================================================
   DOM REFERENCES
   ============================================================ */

const cells       = document.querySelectorAll(".cell");
const statusText  = document.getElementById("statusText");
const restartBtn  = document.getElementById("restartBtn");
const resetScoreBtn = document.getElementById("resetScoreBtn");
const scoreX      = document.getElementById("scoreX");
const scoreO      = document.getElementById("scoreO");
const scoreDraw   = document.getElementById("scoreDraw");
const themeToggle = document.getElementById("themeToggle");
const themeIcon   = document.getElementById("themeIcon");
const htmlEl      = document.documentElement;

/* ============================================================
   GAME LOGIC
   ============================================================ */

/**
 * Check if the board has a winner.
 * @param {Array<string|null>} board
 * @returns {{ winner: string, pattern: number[] } | null}
 */
function checkWinner(board) {
  for (const pattern of WIN_PATTERNS) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], pattern };
    }
  }
  return null;
}

/**
 * Check if the board is fully filled (draw condition).
 * @param {Array<string|null>} board
 * @returns {boolean}
 */
function checkDraw(board) {
  return board.every((cell) => cell !== null);
}

/**
 * Handle a cell click at the given index.
 * @param {number} index
 */
function handleCellClick(index) {
  // Guard: ignore if cell already occupied or game is over
  if (state.board[index] || state.gameOver) return;

  // Place current player's symbol
  state.board[index] = state.currentPlayer;
  renderCell(index);

  // Check for win
  const result = checkWinner(state.board);
  if (result) {
    state.gameOver = true;
    state.scores[result.winner]++;
    updateScoreboard(result.winner);
    highlightWinners(result.pattern);
    renderStatus("win", result.winner);
    disableBoard();
    return;
  }

  // Check for draw
  if (checkDraw(state.board)) {
    state.gameOver = true;
    state.scores.draw++;
    updateScoreboard("draw");
    renderStatus("draw");
    return;
  }

  // Switch player
  state.currentPlayer = state.currentPlayer === "X" ? "O" : "X";
  renderStatus("turn");
}

/* ============================================================
   RENDER / UI UPDATES
   ============================================================ */

/**
 * Render the value of a single cell.
 * @param {number} index
 */
function renderCell(index) {
  const cell = cells[index];
  cell.textContent = state.board[index];
  cell.dataset.value = state.board[index];
  cell.disabled = true;

  // Trigger enter animation
  cell.classList.remove("placed");
  // Force reflow so animation re-triggers
  void cell.offsetWidth;
  cell.classList.add("placed");
}

/**
 * Update the status message.
 * @param {"turn"|"win"|"draw"} type
 * @param {string} [player]
 */
function renderStatus(type, player) {
  statusText.className = "subtitle"; // reset classes

  if (type === "win") {
    const badge = `<span class="player-badge ${player.toLowerCase()}">${player}</span>`;
    statusText.innerHTML = `Player ${badge} Wins! 🎉`;
    statusText.classList.add("status-win", player === "O" ? "o" : "");
  } else if (type === "draw") {
    statusText.innerHTML = `It's a Draw! 🤝`;
    statusText.classList.add("status-draw");
  } else {
    const badge = `<span class="player-badge ${state.currentPlayer.toLowerCase()}">${state.currentPlayer}</span>`;
    statusText.innerHTML = `Player ${badge} — Your Move`;
  }
}

/**
 * Apply winner highlight class to winning cells.
 * @param {number[]} pattern
 */
function highlightWinners(pattern) {
  pattern.forEach((index) => {
    cells[index].classList.add("winner");
  });
}

/**
 * Disable all board cells (game ended).
 */
function disableBoard() {
  cells.forEach((cell) => (cell.disabled = true));
}

/**
 * Update the scoreboard display for a given outcome.
 * @param {"X"|"O"|"draw"} outcome
 */
function updateScoreboard(outcome) {
  const elMap = { X: scoreX, O: scoreO, draw: scoreDraw };
  const el = elMap[outcome];

  if (outcome === "X") el.textContent = state.scores.X;
  else if (outcome === "O") el.textContent = state.scores.O;
  else el.textContent = state.scores.draw;

  // Score bump animation
  el.classList.remove("bump");
  void el.offsetWidth;
  el.classList.add("bump");
}

/* ============================================================
   GAME CONTROL
   ============================================================ */

/**
 * Restart the current game (keep scores).
 */
function restartGame() {
  state.board = Array(9).fill(null);
  state.currentPlayer = "X";
  state.gameOver = false;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.dataset.value = "";
    cell.disabled = false;
    cell.classList.remove("placed", "winner");
  });

  renderStatus("turn");
}

/**
 * Reset everything including scores.
 */
function resetScores() {
  state.scores = { X: 0, O: 0, draw: 0 };
  scoreX.textContent = "0";
  scoreO.textContent = "0";
  scoreDraw.textContent = "0";
  restartGame();
}

/* ============================================================
   THEME TOGGLE
   ============================================================ */

/**
 * Toggle between dark and light themes.
 */
function toggleTheme() {
  const isDark = htmlEl.dataset.theme === "dark";
  htmlEl.dataset.theme = isDark ? "light" : "dark";
  themeIcon.textContent = isDark ? "🌙" : "☀️";

  // Persist preference
  try {
    localStorage.setItem("ttt-theme", htmlEl.dataset.theme);
  } catch (_) {
    // localStorage may not be available — fail silently
  }
}

/**
 * Load saved theme preference from localStorage.
 */
function loadTheme() {
  try {
    const saved = localStorage.getItem("ttt-theme");
    if (saved) {
      htmlEl.dataset.theme = saved;
      themeIcon.textContent = saved === "light" ? "🌙" : "☀️";
    }
  } catch (_) {
    // fail silently
  }
}

/* ============================================================
   EVENT LISTENERS
   ============================================================ */

// Board cells
cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    const index = parseInt(cell.dataset.index, 10);
    handleCellClick(index);
  });
});

// Buttons
restartBtn.addEventListener("click", restartGame);
resetScoreBtn.addEventListener("click", resetScores);
themeToggle.addEventListener("click", toggleTheme);

/* ============================================================
   INIT
   ============================================================ */

(function init() {
  loadTheme();
  renderStatus("turn");
  console.info("🎮 Tic Tac Toe — Developed by Harshal Chirde");
})();
