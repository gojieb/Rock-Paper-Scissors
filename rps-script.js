console.log("Commencing Rock Paper Scissors!");

let humanScore = 0;
let computerScore = 0;

console.log(getComputerChoice());
let computerChoice = getComputerChoice();
let humanChoice = getHumanChoice();
console.log(humanChoice);

function getComputerChoice(){
    return Math.floor(Math.random()*3)+1;
}

function getHumanChoice(){
    return Number(prompt("1: Rock, 2: Paper, 3: Scissors", ""));
}

// logic to play a single round
function playRound(humanChoice,computerChoice){

}

// logic to play a set of 5 round
//function playGame
// move playRound inside playGame
// repeat playRound 5 times

//write logic of which choice defeats what
//bigger number wins, except 1 wins against 3