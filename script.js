
// Initialize score variables
let humanScore = 0;
let computerScore = 0;


// Generate a random number to pick and return random choice
function getComputerChoice() {
  //Generate a random number from 1 to 10
  let randomNumber = Math.random() * 10;
  // Initialize variable that will contain the random choice
  let computerChoice;

  console.log(randomNumber);

  // Pass the random number through conditionals to pick a choice
  if (randomNumber <= 3.33) {
    computerChoice = "rock";
  } else if (randomNumber <= 6.66) {
    computerChoice = "paper";
  } else {
    computerChoice = "scissors";
  }

  console.log(computerChoice);

  // Return the selected choice as a value
  return computerChoice;
}

// Get the user choice and return it
function getHumanChoice() {
  // Store the user input inside a variable
  let humanChoice = (prompt("Rock, Paper or Scissors?")).toLowerCase();

  console.log(humanChoice);

  // Return the variable with its value
  return humanChoice;
}

// Function to play a single round
function playRound(humanChoice, computerChoice) {

  // Cases where the user wins the round
  if ((humanChoice === "rock" && computerChoice === "scissors")
    || (humanChoice === "scissors" && computerChoice === "paper")
    || (humanChoice === "paper" && computerChoice === "rock")
  ) {
    // Increment the user's score
    humanScore++;

    console.log(`You win! ${humanChoice} beats ${computerChoice}. The score is: You = ${humanScore}, Computer = ${computerScore}.`);

    // Case where there's a tie
  } else if (humanChoice === computerChoice) {;
    console.log(`This round is a tie. The score is: You = ${humanScore}, Computer = ${computerScore}.`);
  } else {
    // If none of the cases where the user wins comes true, increment the computer's score
    computerScore++;

    console.log(`You lose! ${computerChoice} beats ${humanChoice}.  The score is: You = ${humanScore}, Computer = ${computerScore}.`);
  }
}

// Store function values in variables to pass as arguments later
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

// Call the playRound function
playRound(humanSelection, computerSelection);

