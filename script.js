let currentPlayer = "X";
let arr = Array(9).fill(null);
let gameOver = false;
const statusEl = document.getElementById("status");

function checkWinner() {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];

  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (arr[a] && arr[a] === arr[b] && arr[a] === arr[c]) {
      statusEl.textContent = `🎉 Player ${currentPlayer} Wins!`;
      document.getElementById(a).classList.add("winner");
      document.getElementById(b).classList.add("winner");
      document.getElementById(c).classList.add("winner");
      gameOver = true;
      return true;
    }
  }

  if (!arr.some(e => e === null)) {
    statusEl.textContent = "🤝 It's a Draw!";
    statusEl.classList.add("draw");
    gameOver = true;
    return true;
  }

  return false;
}

function handleClick(el) {
  const id = Number(el.id);
  if (arr[id] !== null || gameOver) return;

  arr[id] = currentPlayer;
  el.textContent = currentPlayer;
  el.classList.add("taken");

  if (checkWinner()) return;

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusEl.textContent = `Player ${currentPlayer}'s Turn`;
}

function restartGame() {
  arr = Array(9).fill(null);
  currentPlayer = "X";
  gameOver = false;
  statusEl.textContent = "Player X's Turn";
  statusEl.classList.remove("draw");

  document.querySelectorAll(".col").forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("taken", "winner");
  });
}
