const players = [
    { name: "David", symbol: "X" },
    { name: "Elizabeth", symbol: "O" }
]

let currentPlayerIndex = 0

document.getElementById("p1-name").textContent = players[0].name
document.getElementById("p2-name").textContent = players[1].name

const squares = document.querySelectorAll(".square")

squares[0].addEventListener("click", function () {
    squares[0].textContent = players[currentPlayerIndex].symbol
})
// LOOP: Loop through every square in the grid
squares.forEach(function (square) {
    // CONDITIONAL STATEMENT: Only allow a move if the square is empty
    if (square.textContent === "") {

        // 1️⃣ Place the current player's symbol in the box
        square.textContent = players[currentPlayerIndex].symbol;

        // 2️⃣ & 3️⃣ Switch to the other player
        // If index is 0, it becomes 1. If it's 1, it becomes 0.
        if (currentPlayerIndex === 0) {
            currentPlayerIndex = 1;
        } else {
            currentPlayerIndex = 0;
        }

    } else {
        // Optional: Alert me if someone tries to click an occupied square
        console.log("This box is already taken!");
    }
});
;
