console.log("Commencing Rock Paper Scissors!");

const body = document.body;

const btnPlay = document.createElement("button");
btnPlay.textContent = "Start Game";
btnPlay.style.alignSelf = "center";

const btnRock = document.createElement("button");
btnRock.textContent = "Rock";
btnRock.style.margin = "10px"
btnRock.style.width = "80px";

const btnPaper = document.createElement("button");
btnPaper.textContent = "Paper";
btnPaper.style.margin = "10px";
btnPaper.style.width = "80px";

const btnScissors = document.createElement("button");
btnScissors.textContent = "Scissors";
btnScissors.style.margin = "10px";
btnScissors.style.width = "80px";

const divRound = document.createElement("div");
const divButtons = document.createElement("div");
divButtons.style.alignContent = "center";

const divPlayerChoice = document.createElement("div");
const divComputerChoice = document.createElement("div");
const divResult = document.createElement("div");

body.style.display = "flex";
body.style.alignItems = "center";
body.style.flexDirection = "column";
body.appendChild(btnPlay);

btnPlay.addEventListener("click", () => {
    if (body.contains(divPlayerChoice)) {
        body.removeChild(divPlayerChoice);
    }
    if (body.contains(divComputerChoice)) {
        body.removeChild(divComputerChoice);
    }
    if (body.contains(divResult)) {
        body.removeChild(divResult);
    }
    playGame();
})
//callers


//functions
//human input are words
function getHumanChoice() {
    //accept words as inputs
    //simplify to lowercase
    //convert choice into int 1,2,3
    const humanChoice = (prompt("1: Rock, 2: Paper, 3: Scissors", "").toLowerCase());

    if (humanChoice.includes("rock") || humanChoice.includes("1")) {
        console.log("you chose Rock");
        return 1;
    } else if (humanChoice.includes("paper") || humanChoice.includes("2")) {
        console.log("you chose Paper");
        return 2;
    } else {
        console.log("you chose Scissors");
        return 3;
    }
}

function getComputerChoice() {
    //log computer choice as words
    const computerChoice = Math.floor(Math.random() * 3) + 1;

    //log computer's choice
    switch (computerChoice) {
        case 1:
            divComputerChoice.textContent = "computer chose Rock";
            body.appendChild(divComputerChoice);
            break;
        case 2:
            divComputerChoice.textContent = "computer chose Paper";
            body.appendChild(divComputerChoice);
            break;
        case 3:
            divComputerChoice.textContent = "computer chose Scissors";
            body.appendChild(divComputerChoice);
            break;
    }
    return computerChoice;
}

// logic to play a single round
function playRound(humanChoice, computerChoice) {
    //logic of which choice defeats what
    //if same choice return p0 as tie
    //if 1 : 3, 1 wins
    //else if bigger number > smaller number, bigger wins
    //bigger number wins, except 1 wins against 3
    //return who wins as p1 or p2
    //if human wins return p1 else return p2
    if (humanChoice === computerChoice) {
        return "p0";
    } else if (humanChoice === 1 && computerChoice === 3) {
        return "p1";
    } else if (humanChoice === 3 && computerChoice === 1) {
        return "p2";
    } else if (humanChoice > computerChoice) {
        return "p1";
    } else {
        return "p2";
    }
}

// logic to play a set of 5 round
//function playGame contains 5 rounds
function playGame() {
    let playerScore = 0;
    let computerScore = 0;

    body.removeChild(btnPlay);
    divRound.textContent = 'Round 1 of 5';
    body.appendChild(divRound);
    body.appendChild(divButtons);
    divButtons.appendChild(btnRock);
    divButtons.appendChild(btnPaper);
    divButtons.appendChild(btnScissors);

    let humanChoice = 0;
    let computerChoice = 0;
    let roundScore = 0;
    let round = 0;

    btnRock.addEventListener("click", clickHandler);
    btnPaper.addEventListener("click", clickHandler);
    btnScissors.addEventListener("click", clickHandler);

    function clickHandler(e) {
        e.preventDefault();
        const choice = e.target.textContent;
        divPlayerChoice.textContent = `you chose ${choice}`;
        body.appendChild(divPlayerChoice);

        switch (choice) {
            case 'Rock':
                humanChoice = 1;
                break;
            case 'Paper':
                humanChoice = 2;
                break;
            case 'Scissors':
                humanChoice = 3;
                break;
        }
        computerChoice = getComputerChoice();
        roundScore = playRound(humanChoice, computerChoice);
        round++;
        divRound.textContent = `Round ${round} of 5`;

        roundScoring(roundScore);
        //log who wins round

        if (round === 5) {
            finalize();
        }
    }

    function roundScoring(roundScore) {
        if (roundScore === "p1") {
            playerScore++;
            divResult.textContent = `You won the round. Score: ${playerScore} : ${computerScore}`;
            body.appendChild(divResult);
        } else if (roundScore === "p2") {
            computerScore++;
            divResult.textContent = `Computer won the round. Score: ${playerScore} : ${computerScore}`;
            body.appendChild(divResult);
        } else {
            divResult.textContent = `Tie! Score: ${playerScore} : ${computerScore}`;
            body.appendChild(divResult);
        }        //log who wins round
    };

    function finalize() {
        body.removeChild(divButtons);
        if (playerScore > computerScore) {
            divResult.textContent = `Game Set. Score: ${playerScore} : ${computerScore}. You Win!`;
        } else if (playerScore < computerScore) {
            divResult.textContent = `Game Set. Score: ${playerScore} : ${computerScore}. You Lose!`;
        }
        else {
            divResult.textContent = `Game Set. Score: ${playerScore} : ${computerScore}. It's a tie!`;
        }

        btnPlay.textContent = 'Play Again';
        body.appendChild(btnPlay);
    }
}

