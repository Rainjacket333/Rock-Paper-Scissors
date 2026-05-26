
let i = 0;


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

function getHumanChoice(userchoice){
    switch(userchoice.toLowerCase()){
        case "scissors":
            return "Scissors...";
        case "paper":
            return "Paper...";
        case "rock":
            return "Rock...";
        default:
            return "invalid entry";
    }
}

let paperButton = document.querySelector("#paper");
paperButton.addEventListener("click", () => {
    playRound(getHumanChoice("paper"));
})

let rockButton = document.querySelector("#rock");
rockButton.addEventListener("click", () => {
    playRound(getHumanChoice("rock"));
})

let scissorsButton = document.querySelector("#scissors");
scissorsButton.addEventListener("click", () => {
    playRound(getHumanChoice("scissors"));
})



let humanScore = 0;
let computerScore = 0;

    const choiceDiv = document.createElement("div");
    document.body.append(choiceDiv);
    const playerChoiceDisp = document.createElement("p");
    const compChoiceDisp = document.createElement("p");
    choiceDiv.append(playerChoiceDisp, compChoiceDisp);


    const outcomeDiv = document.createElement("div");
    document.body.append(outcomeDiv);
    const outcome = document.createElement('p');
    outcomeDiv.append(outcome);

    const scoreDiv = document.createElement("div");
    document.body.append(scoreDiv);
    console.log("Your Score:" + humanScore);
    const score = document.createElement("p");
    score.textContent = (`Your Score: ${humanScore}`);
    console.log("My Score:" + computerScore);
    const score2 = document.createElement("p");
    score2.textContent = (`My Score: ${computerScore}`);
    scoreDiv.append(score, score2);

    
    

function playRound(userChoice) {
    
   
    
    const computerChoice = getComputerChoice();

    console.log(userChoice);
    playerChoiceDisp.textContent = ("You choose " + userChoice);

    console.log(computerChoice);
    compChoiceDisp.textContent = (computerChoice);


    i++;

    if (userChoice === "Scissors..." && computerChoice === "I choose Scissors") {
        console.log("Tie!");
        outcome.textContent = "we tied";
        
    }
    if (userChoice === "Paper..." && computerChoice === "I choose Paper") {
        console.log("Tie!");
        outcome.textContent = "we tied";
        
    }
    if (userChoice === "Rock..." && computerChoice === "I choose Rock") {
        console.log("Tie!");
        outcome.textContent = "we tied";
    }

    if (userChoice === "Scissors..." && computerChoice === "I choose Rock") {
        console.log("I Win!");
        outcome.textContent = "you lose";
        computerScore++;
    }
    if (userChoice === "Paper..." && computerChoice === "I choose Scissors") {
        console.log("I Win!");
        outcome.textContent = "you lose";
        computerScore++;
    }
    if (userChoice === "Rock..." && computerChoice === "I choose Paper") {
        console.log("I Win!");
        outcome.textContent = "you lose";
        computerScore++;
    }

    if (userChoice === "invalid entry"){
        i--;
    }


    if (userChoice === "Rock..." && computerChoice === "I choose Scissors"){
        console.log("You Win!");
        outcome.textContent = "you win";   
        humanScore++;
    }
     if (userChoice === "Paper..." && computerChoice === "I choose Rock"){
        console.log("You Win!");
        outcome.textContent = "you win";
        humanScore++;
     }

    if (userChoice === "Scissors..." && computerChoice === "I choose Paper"){
        console.log("You Win!");
        outcome.textContent = "you win";
        humanScore++;        
    }

         score.textContent = (`Your Score: ${humanScore}`);
         score2.textContent = (`My Score: ${computerScore}`);

    if (i === 5) {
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
    }
}


