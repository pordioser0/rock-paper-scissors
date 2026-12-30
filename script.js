// Initialize score variables
let humanScore = 0;
let computerScore = 0;
let roundCount = 1;

const leftScore = document.querySelector(".left");
const rightScore = document.querySelector(".right");
const scoreElement = document.querySelectorAll(".score");

function styleScoreElements() {
  const leftSideWin = humanScore > computerScore;
  const rightSideWin = computerScore > humanScore;

  if (leftSideWin) {
    leftScore.setAttribute("style", "background-color: lightgreen;");
    rightScore.setAttribute("style", "background-color: salmon");
  } else if (rightSideWin) {
    leftScore.setAttribute("style", "background-color: salmon;");
    rightScore.setAttribute("style", "background-color: lightgreen");
  }
}

// Select the element to show the results
const resultList = document.querySelector(".resultList");
const showComputerChoice = document.querySelector(".computer-choice");

function showResult() {
  // Compare the final scores to decide a winner
  let declareWinner = (humanScore > computerScore) ? `You win, congratulations! ${humanScore} vs. ${computerScore}.` :
    (humanScore === computerScore) ? `It's over with a draw: ${humanScore} vs. ${computerScore}.` :
    `You lose the game! ${humanScore} vs. ${computerScore}.`;
    
  // Show who won the entire game
  const finalResult = document.querySelector("#result");
  const para = document.createElement("p");
  para.textContent = declareWinner;
  para.classList.add("verdict");
  finalResult.appendChild(para);
}

// Finds out which button was clicked and updates humanChoice value
function getHumanChoice(event) {
  let target = event.target;
  let humanChoice;

  switch (target.id) {
    case "rock":
      return (humanChoice = target.value);
    case "paper":  
      return (humanChoice = target.value);
    case "scissors":  
      return (humanChoice = target.value);
  }
}

// Generates a random number to compare and returns a random choice
function getComputerChoice() {
  let computerChoice;
  let randomNumber = Math.random() * 10;

  if (randomNumber <= 3.33) {
    computerChoice = "ROCK";
  } else if (randomNumber <= 6.66) {
    computerChoice = "PAPER";
  } else {
    computerChoice = "SCISSORS";
  }
  return computerChoice;
}

// Receives user and computer's choices to play a single round
function playRound(humanChoice, computerChoice) {

  // Select the elements to show each round's result
  const roundResult = document.createElement("li");
  const currentRound = document.createElement("p")
  const playerChoice = document.createElement("span");
  const pcChoice = document.createElement("span");
  const versus = document.createElement("span");
  roundResult.appendChild(currentRound);
  roundResult.appendChild(playerChoice);
  roundResult.appendChild(versus);
  roundResult.appendChild(pcChoice);

  showComputerChoice.textContent = `${computerChoice}`;
  currentRound.textContent = `⎯ Round #${roundCount} ⎯`;
  playerChoice.textContent = `${humanChoice}`;
  versus.textContent = ` vs. `;
  pcChoice.textContent = `${computerChoice}`;

  // Evaluates all cases when the user wins the round against the computer
  if ((humanChoice === "ROCK" && computerChoice === "SCISSORS")
    || (humanChoice === "SCISSORS" && computerChoice === "PAPER")
    || (humanChoice === "PAPER" && computerChoice === "ROCK")
  ) {
    humanScore++;
    playerChoice.classList.add("winner");
    pcChoice.classList.add("loser");

    // Case when there's a tie
  } else if (humanChoice === computerChoice) {
    console.log("tie");
    playerChoice.classList.add("tie");
    pcChoice.classList.add("tie");
  } else {
    // If none of the cases where the user wins comes true, the computer wins the round
    computerScore++;
    pcChoice.classList.add("winner");
    playerChoice.classList.add("loser");
  }
  leftScore.textContent = humanScore;
  rightScore.textContent = computerScore;
  resultList.appendChild(roundResult);
}

// Selects the form element
let playerChoices = document.querySelector("#playerChoices");

// When a button is clicked, the round begins
playerChoices.addEventListener("click", (event) => {

  let target = event.target.id === "playerChoices";

  if (target) {
    return;
  } else {
    const computerSelection = getComputerChoice();
    const humanSelection = getHumanChoice(event);

    if (roundCount >= 5) {
      playRound(humanSelection, computerSelection);
      playerChoices.remove();
      showComputerChoice.remove();
      styleScoreElements(humanScore, computerScore);
      showResult()
    } else {
      playRound(humanSelection, computerSelection);
    }
  }

  roundCount++;
});