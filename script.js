const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const status = document.querySelector("#status");

let currentPlayer = "O";
let gameActive = true;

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

const updateStatus = (message) => {
    if (status) {
        status.innerText = message;
    }
};

const checkWinner = () => {
    const values = Array.from(boxes).map((box) => box.innerText);

    for (const [a, b, c] of winPatterns) {
        if (values[a] !== "" && values[a] === values[b] && values[a] === values[c]) {
            return values[a];
        }
    }
    return null;
};

const handleBoxClick = (event) => {
    const box = event.currentTarget;
    if (!gameActive || box.innerText !== "") {
        return;
    }

    box.innerText = currentPlayer;
    box.disabled = true;

    const winner = checkWinner();
    if (winner) {
        updateStatus(`Player ${winner} wins!`);
        gameActive = false;
        return;
    }

    const isDraw = Array.from(boxes).every((box) => box.innerText !== "");
    if (isDraw) {
        updateStatus("It's a draw!");
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "O" ? "X" : "O";
    updateStatus(`Player ${currentPlayer}'s turn`);
};

boxes.forEach((box) => {
    box.addEventListener("click", handleBoxClick);
});

const resetGame = () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    currentPlayer = "O";
    gameActive = true;
    updateStatus("Player O starts");
};

if (resetBtn) {
    resetBtn.addEventListener("click", resetGame);
}
