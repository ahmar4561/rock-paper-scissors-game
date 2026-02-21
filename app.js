let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const genCompChoice = () =>{
     const option = ["rock","paper","scissors"];
     const randIdx = Math.floor(Math.random() *3);
     return option[randIdx];
};

const drawGame = () => {
    msg.innerText = "Game was Draw. Play again";
    msg.style.backgroundColor = "#081b31"; // fixed
};

const showWinner = (userwin, userchoice, compChoice) =>{
 if (userwin) {
        userScore++;
        userScorepara.innerText = userScore;
        msg.innerText = `You Win! Your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else {
        compScore++;
        compScorepara.innerText = compScore;
        msg.innerText = `You lose! ${compChoice} beats Your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame  = (userchoice) => {
    const compChoice = genCompChoice();
    if (userchoice === compChoice) {
     drawGame();
} else {
    let userwin = true;

    if (userchoice === "rock") {
        userwin = compChoice === "paper" ? false : true;
    } 
    else if (userchoice === "paper") {
        userwin = compChoice === "scissors" ? false : true;
    } 
    else {
        userwin = compChoice === "rock" ? false : true;
    }


    showWinner (userwin, userchoice, compChoice);
}
    
};


choices.forEach ((choice)=> {
choice.addEventListener("click", () =>{
const userchoice = choice.getAttribute("id")
        playGame(userchoice);
    });
});