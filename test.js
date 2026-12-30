// Initialize score variables
let humanScore = 0;
let computerScore = 0;
let roundCount = 1;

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

  console.log(`PC picked: ${computerChoice}`);
  return computerChoice;
}

// Select the element to show the results
const resultList = document.querySelector(".resultList");


// Receives user and computer's choices to play a single round
function playRound(humanChoice, computerChoice) {

  // Select the elements to show each round's result
  const roundResult = document.createElement("li");
  const comparison = document.createElement("span");
  const currentScore = document.createElement("p")
  const roundChoices = document.createElement("p");
  roundResult.appendChild(roundChoices);
  roundResult.appendChild(comparison);
  roundResult.appendChild(currentScore);

  roundChoices.textContent = `⎯ Round #${roundCount} = ${humanChoice} vs. ${computerChoice}`;

  // Evaluates all cases when the user wins the round against the computer
  if ((humanChoice === "rock" && computerChoice === "scissors")
    || (humanChoice === "scissors" && computerChoice === "paper")
    || (humanChoice === "paper" && computerChoice === "rock")
  ) {
    humanScore++;

    comparison.textContent = `You win! ${humanChoice} beats ${computerChoice}.`
    currentScore.textContent = `The score is: You = ${humanScore}, Computer = ${computerScore}.`;

    // Case when there's a tie
  } else if (humanChoice === computerChoice) {

    comparison.textContent = `This round is a tie.`;
    currentScore.textContent = `The score is: You = ${humanScore}, Computer = ${computerScore}.`;
  
  } else {
    // If none of the cases where the user wins comes true, the computer wins the round
    computerScore++;

    comparison.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
    currentScore.textContent = `The score is: You = ${humanScore}, Computer = ${computerScore}.`;
  }
  resultList.appendChild(roundResult);
}

// Selects the form element
let playerChoices = document.querySelector("#playerChoices");

// When a button is clicked, the round begins
playerChoices.addEventListener("click", (event) => {
  const computerSelection = getComputerChoice();
  const humanSelection = getHumanChoice(event);
  
  if (roundCount === 5) {
    playRound(humanSelection, computerSelection);

    // Remove the form
    playerChoices.remove();

    // Compare the final scores to decide a winner
    let declareWinner = (humanScore > computerScore) ? `You win, congratulations! ${humanScore} vs. ${computerScore}.` :
      (humanScore === computerScore) ? `It's over with a draw: ${humanScore} vs. ${computerScore}.` :
      `You lose the game! ${humanScore} vs. ${computerScore}.`;
      
    // Show who won the entire game
    const finalResult = document.querySelector("#result");
    const para = document.createElement("p");
    para.textContent = declareWinner;
    finalResult.appendChild(para);
  } else {
    playRound(humanSelection, computerSelection);
  }

  roundCount++;
});


