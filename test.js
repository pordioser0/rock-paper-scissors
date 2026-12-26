// Initialize score variables
let humanScore = 0;
let computerScore = 0;
let roundCount = 1;

// Selects the form element
let playerChoices = document.querySelector("#playerChoices");

// Finds out which button was clicked and updates humanChoice value
function getHumanChoice(event) {
  let target = event.target;
  let humanChoice;

  let round = document.querySelector("#roundCount");
  round.textContent = `⎯ Round #${roundCount} ⎯`;
  results.appendChild(round);

  switch (target.id) {
    case "rock":
      console.log(`Player picked: ${target.value}`);
      return (humanChoice = target.value);
    case "paper":  
      console.log(`Player picked: ${target.value}`);
      return (humanChoice = target.value);
    case "scissors":  
      console.log(`Player picked: ${target.value}`);
      return (humanChoice = target.value);
  }
}

// Generates a random number to compare and returns a random choice
function getComputerChoice() {
  let computerChoice;
  let randomNumber = Math.random() * 10;

  if (randomNumber <= 3.33) {
    computerChoice = "rock";
  } else if (randomNumber <= 6.66) {
    computerChoice = "paper";
  } else {
    computerChoice = "scissors";
  }

  console.log(`PC picked: ${computerChoice}`);
  return computerChoice;
}

// Receives user and computer's choices to play a single round
function playRound(humanChoice, computerChoice) {

  let results = document.querySelector("#results");
  let para = document.createElement("p");
  let scorePara = document.createElement("p");
  para.textContent += `| You: ${humanChoice} | vs. | PC: ${computerChoice} |`;
  results.appendChild(para);

  // Evaluates all cases when the user wins the round against the computer
  if ((humanChoice === "rock" && computerChoice === "scissors")
    || (humanChoice === "scissors" && computerChoice === "paper")
    || (humanChoice === "paper" && computerChoice === "rock")
  ) {
    humanScore++;

    para.textContent += ` = You win! ${humanChoice} beats ${computerChoice}`;
    scorePara.textContent = `The score is: You = ${humanScore}, Computer = ${computerScore}.`;

    // Case when there's a tie
  } else if (humanChoice === computerChoice) {

    para.textContent += ` = This round is a tie.`;
    scorePara.textContent = `The score is: You = ${humanScore}, Computer = ${computerScore}.`;
  
  } else {
    // If none of the cases where the user wins comes true, the computer wins the round
    computerScore++;

    para.textContent += ` = You lose! ${computerChoice} beats ${humanChoice}.`;
    scorePara.textContent = `The score is: You = ${humanScore}, Computer = ${computerScore}.`;
  }
  results.appendChild(scorePara);
}

// When a button is clicked, the round begins
playerChoices.addEventListener("click", (event) => {
  const computerSelection = getComputerChoice();
  const humanSelection = getHumanChoice(event);
  
  if (roundCount === 5) {
    playRound(humanSelection, computerSelection);

    playerChoices.remove()
    // Compare the final scores to decide a winner
    let declareWinner = (humanScore > computerScore) ? `You win, congratulations! ${humanScore} vs. ${computerScore}.` :
      (humanScore === computerScore) ? `It's over with a draw: ${humanScore} vs. ${computerScore}.` :
      `You lose the game! ${humanScore} vs. ${computerScore}.`;

    // Show who won the entire game
    console.log(declareWinner);

  } else {
    playRound(humanSelection, computerSelection);
  }

  roundCount++;
});


