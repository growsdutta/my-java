let currentPlayer = "X";

let gameOver = false;

let board = ["", "", "", "", "", "", "", ""];


const winningPatterns = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


function makeMove(index) {

    // Game already finished
    if (gameOver) {
        return;
    }

    // Box already filled
    if (board[index] !== "") {
        return;
    }


    // Put X or O
    board[index] = currentPlayer;


    // Display X or O
    document.getElementsByClassName("box")[index].textContent =
        currentPlayer;


    // Check winner
    if (checkWinner()) {

        document.getElementById("result").textContent =
            "Player " + currentPlayer + " Wins! 🎉";

        gameOver = true;

        return;
    }


    // Check draw
    if (!board.includes("")) {

        document.getElementById("result").textContent =
            "It's a Draw!";

        gameOver = true;

        return;
    }


    // Change player
    if (currentPlayer === "X") {
        currentPlayer = "O";
    }
    else {
        currentPlayer = "X";
    }


    document.getElementById("turn").textContent =
        "Player " + currentPlayer + "'s Turn";
}


function checkWinner() {

    for (let pattern of winningPatterns) {

        let a = pattern[0];
        let b = pattern[1];
        let c = pattern[2];


        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            return true;
        }
    }

    return false;
}


function resetGame() {

    currentPlayer = "X";

    gameOver = false;

    board = ["", "", "", "", "", "", "", ""];


    let boxes = document.getElementsByClassName("box");

    for (let box of boxes) {
        box.textContent = "";
    }


    document.getElementById("turn").textContent =
        "Player X's Turn";

    document.getElementById("result").textContent = "";
}