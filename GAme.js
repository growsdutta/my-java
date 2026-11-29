let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {

    const choices = ["stone", "paper", "scissors"];

    // Computer random choice
    const randomIndex = Math.floor(Math.random() * choices.length);

    const computerChoice = choices[randomIndex];

    // Display choices
    document.getElementById("userChoice").textContent =
        "You: " + userChoice;

    document.getElementById("computerChoice").textContent =
        "Computer: " + computerChoice;


    let result;


    // Draw
    if (userChoice === computerChoice) {

        result = "It's a Draw!";

    }

    // User wins
    else if (
        (userChoice === "stone" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "stone") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {

        result = "You Win! 🎉";
        userScore++;

    }

    // Computer wins
    else {

        result = "Computer Wins! 🤖";
        computerScore++;

    }


    // Display result
    document.getElementById("result").textContent = result;

    document.getElementById("userScore").textContent = userScore;

    document.getElementById("computerScore").textContent = computerScore;
}


function resetGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("userScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;

    document.getElementById("userChoice").textContent = "You: -";
    document.getElementById("computerChoice").textContent = "Computer: -";

    document.getElementById("result").textContent =
        "Choose something!";
}