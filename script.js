// Main function that encapsules everything
function playGame() {

  // Initialize score variables
  let humanScore = 0;
  let computerScore = 0;
  
  // Generate a random number, then compare and return random choice
  function getComputerChoice() {
    //Generate a random number between 1 and 10
    let randomNumber = Math.random() * 10;
    // Initialize variable that will contain the random choice
    let computerChoice;

    // console.log(randomNumber);

    // Pass the random number through conditionals to pick a choice
    if (randomNumber <= 3.33) {
      computerChoice = "rock";
    } else if (randomNumber <= 6.66) {
      computerChoice = "paper";
    } else {
      computerChoice = "scissors";
    }

    console.log(`PC: ${computerChoice}`);

    // Return the selected choice as a value
    return computerChoice;
  }

  // Get the user choice and return it
  function getHumanChoice() {
    // Store the user input inside a variable
    let humanChoice = (prompt("Rock, Paper or Scissors?")).toLowerCase();

    console.log(`Player: ${humanChoice}`);

    // Return the variable with its value
    return humanChoice;
  }

  // Function to play a single round
  function playRound(humanChoice, computerChoice) {

    // Cases when the user wins the round against the computer
    if ((humanChoice === "rock" && computerChoice === "scissors")
      || (humanChoice === "scissors" && computerChoice === "paper")
      || (humanChoice === "paper" && computerChoice === "rock")
    ) {
      // Increment the user's score
      humanScore++;

      console.log(`You win! ${humanChoice} beats ${computerChoice}. The score is: You = ${humanScore}, Computer = ${computerScore}.`);

      // Case when there's a tie
    } else if (humanChoice === computerChoice) {;
      console.log(`This round is a tie. The score is: You = ${humanScore}, Computer = ${computerScore}.`);
    } else {
      // If none of the cases where the user wins comes true, the computer wins
      computerScore++;

      console.log(`You lose! ${computerChoice} beats ${humanChoice}. The score is: You = ${humanScore}, Computer = ${computerScore}.`);
    }
  }

  // Loop of 5 iterations for each game round
    for (let i = 1; i <= 5; i++) {
      console.log(`⎯ Round #${i} ⎯`);

    // Assign function calls in variables to pass as arguments later
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    // Call the playRound function
    playRound(humanSelection, computerSelection);
    }

  // Compare the final scores and store the string inside a variable
  let declareWinner = (humanScore > computerScore) ? `You win, congratulations! ${humanScore} vs. ${computerScore}.` :
    (humanScore === computerScore) ? `It's over with a draw: ${humanScore} vs. ${computerScore}.` :
    `You lose the game! ${humanScore} vs. ${computerScore}.`;

  // Show who won the entire game
  console.log(declareWinner);
}

// Run the game
playGame();

