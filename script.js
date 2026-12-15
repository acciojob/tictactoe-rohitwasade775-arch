//your JS code here. If required.

const player1Input = document.getElementById("player-1");
const player2Input = document.getElementById("player-2");

const submitBtn = document.getElementById("submit");

const form = document.getElementById("form");
const game = document.getElementById("game");

const message = document.querySelector(".message");

const cells = document.querySelectorAll(".cell");

// Store player names
let players = [];

// Store current player
let currentPlayer = 0;

// Store board values
let board = ["", "", "", "", "", "", "", "", ""];

// Check winning combinations
let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let gameOver = false;


// Start game
submitBtn.addEventListener("click", function() {

    let name1 = player1Input.value.trim();
    let name2 = player2Input.value.trim();

    if (name1 === "" || name2 === "") {
        alert("Please enter both player names");
        return;
    }

    players = [name1, name2];

    form.style.display = "none";
    game.style.display = "block";

    message.innerText = players[0] + ", you're up";

});


// Handle cell click
cells.forEach(function(cell) {

    cell.addEventListener("click", function() {

        let index = Number(this.id) - 1;

        // Check if cell is already filled
        if (board[index] !== "" || gameOver) {
            return;
        }

        // Decide X or O
        let symbol = currentPlayer === 0 ? "x" : "o";

        // Add symbol to board
        board[index] = symbol;

        this.innerText = symbol;

        // Check winner
        let won = false;

        for (let i = 0; i < winningCombinations.length; i++) {

            let combination = winningCombinations[i];

            if (
                board[combination[0]] === symbol &&
                board[combination[1]] === symbol &&
                board[combination[2]] === symbol
            ) {
                won = true;
                break;
            }
        }

        // If player wins
        if (won) {

            message.innerText =
                players[currentPlayer] + " congratulations you won!";

            gameOver = true;
            return;
        }

        // Check draw
        if (board.every(cell => cell !== "")) {

            message.innerText = "It's a draw!";
            gameOver = true;
            return;
        }

        // Switch player
        currentPlayer = currentPlayer === 0 ? 1 : 0;

        message.innerText =
            players[currentPlayer] + ", you're up";

    });

});

