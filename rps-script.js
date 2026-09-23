console.log("Commencing Rock Paper Scissors!");


//callers
playGame();


//functions
//human input are words
function getHumanChoice() {
    const number = (prompt("1: Rock, 2: Paper, 3: Scissors", ""));
    //accept words as inputs
    //simplify to lowercase
    //simplify words into numbers 1,2,3
    //convert into int
}

function getComputerChoice() {
    return Math.floor(Math.random() * 3) + 1;
}

// logic to play a single round
function playRound(humanChoice, computerChoice) {
    //log player's choice
    //log computer's choice
    //logic of which choice defeats what
    //if 1 : 3, 1 wins
    //else if bigger number : smaller number, bigger wins
    //bigger number wins, except 1 wins against 3
    //log who wins
    //if human wins return p1 else return p2
    console.log();
}

//function playGame contains 5 rounds
//repeat round 5 times
// logic to play a set of 5 round
function playGame() {
    let playerScore = 0;
    let computerScore = 0;
    for (let i = 0; i < 4; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        let roundScore = playRound(humanChoice,computerChoice);
        //log who wins round
        if (roundScore === "p1") {
            playerScore++;
        } else {
            computerScore++;
        }
    }
    if (playerScore > computerScore) {
        console.log("You Win!");
    }
}





// move playRound inside playGame
// repeat playRound 5 times

