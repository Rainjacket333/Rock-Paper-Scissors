console.log("hello world!");
let i = 0;
let userScore=0;
let ComputerScore=0;

function getComputerChoice(computerChoice){
    let number = Math.random();
    let a = "I choose Scissors";
    let b = "I choose Rock";
    let c = "I choose Paper";
    if (number < (1/3)){
        return a;
    }
    else if (number < (2/3)){
        return b;
    }

    else {return c};
}

let d = "paper";
let e = "rock";
let f = "scissors";

function getHumanChoice(humanChoice){
let userchoice = window.prompt();

switch(userchoice.toLowerCase()){
case f.toLowerCase(): return "Scissors...";
break;
case d.toLowerCase(): return "Paper...";
break;
case e.toLowerCase(): return "Rock...";
break;
default: return "invalid entry";
break;
}
}

let humanScore = 0;
let computerScore = 0;

function playRound() {
    while (i<5){

    console.log("Your Score:" + humanScore);
    console.log("My Score:" + computerScore);

const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();

    console.log(humanChoice);
    console.log(computerChoice);
    i++;

    if (humanChoice === "Scissors..." && computerChoice === "I choose Scissors") {
        console.log("Tie!");
    }
    if (humanChoice === "Paper..." && computerChoice === "I choose Paper") {
        console.log("Tie!");
    }
    if (humanChoice === "Rock..." && computerChoice === "I choose Rock") {
        console.log("Tie!");
    }

    if (humanChoice === "Scissors..." && computerChoice === "I choose Rock") {
        console.log("I Win!");
        computerScore++;
    }
    if (humanChoice === "Paper..." && computerChoice === "I choose Scissors") {
        console.log("I Win!");
        computerScore++;
    }
    if (humanChoice === "Rock..." && computerChoice === "I choose Paper") {
        console.log("I Win!");
        computerScore++;
    }

    if (humanChoice === "invalid entry"){
        i--;
    }


    if (humanChoice === "Rock..." && computerChoice === "I choose Scissors"){
        console.log("You Win!");
        humanScore++;
    }
     if (humanChoice === "Paper..." && computerChoice === "I choose Rock"){
        console.log("You Win!");
        humanScore++;
     }

    if (humanChoice === "Scissors..." && computerChoice === "I choose Paper"){
        console.log("You Win!");
        humanScore++;
    }

setTimeout(playRound, 3000);

}
}

playRound();

if (humanScore > computerScore){
    alert("You won the game!");
}
else if (humanScore == computerScore){
    alert("We tied!");
}
else {
    alert("You Lost the game!");
}
console.log("Your Score:" + humanScore);
console.log("My Score:" + computerScore);

