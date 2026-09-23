console.log("Commencing Rock Paper Scissors!");


//callers
playGame();


//functions
//human input are words
function getHumanChoice() {
    //accept words as inputs
    //simplify to lowercase
    //convert choice into int 1,2,3
    const humanChoice = (prompt("1: Rock, 2: Paper, 3: Scissors", "").toLowerCase());
    if (humanChoice.includes("rock") || humanChoice.includes("1")){
        console.log("you chose Rock");
        return 1;
    } else if (humanChoice.includes("paper") || humanChoice.includes("2")){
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
    switch (computerChoice){
        case 1:
            console.log("computer chose Rock");
            break;
        case 2:
            console.log("computer chose Paper");
            break;
        case 3:
            console.log("computer chose Scissors");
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
    if (humanChoice === computerChoice){
        return "p0";
    } else if (humanChoice === 1 && computerChoice === 3){
        return "p1";
    } else if (humanChoice === 3 && computerChoice === 1){
        return "p2";
    } else if (humanChoice > computerChoice){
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
//repeat round 5 times
    for (let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        let roundScore = playRound(humanChoice,computerChoice);
//log who wins round
        if (roundScore === "p1") {
            playerScore++;
            console.log(`You won the round. Score: ${playerScore} : ${computerScore}`);
        } else if (roundScore === "p2"){
            computerScore++;
            console.log(`Computer won the round. Score: ${playerScore} : ${computerScore}`);
        }else {
            console.log(`Tie! Score: ${playerScore} : ${computerScore}`);
        }
    }
    if (playerScore > computerScore) {
        console.log(`Game Set. Score: ${playerScore} : ${computerScore}. You Win!`);
    } else if (playerScore < computerScore){
        console.log(`Game Set. Score: ${playerScore} : ${computerScore}. You Lose!`);
    }
    else {
        console.log(`Game Set. Score: ${playerScore} : ${computerScore}. It's a tie!`);
    }
}

