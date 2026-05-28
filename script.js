// Step 1: Sanity check
console.log("Hello World");

// ─────────────────────────────────────────────
// Step 2: Get the computer's choice
// ─────────────────────────────────────────────

function getComputerChoice() {
  const randomNumber = Math.random(); // 0 (inclusive) → 1 (exclusive)

  if (randomNumber < 1 / 3) {
    return "rock";
  } else if (randomNumber < 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

// ─────────────────────────────────────────────
// Step 3: Get the human's choice
// ─────────────────────────────────────────────

function getHumanChoice() {
  return prompt("Enter your choice: rock, paper, or scissors").toLowerCase();
}

// ─────────────────────────────────────────────
// Helper
// ─────────────────────────────────────────────

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ─────────────────────────────────────────────
// Step 6: Play the entire game
// ─────────────────────────────────────────────

function playGame() {
  // Step 4: Score variables (inside playGame per Step 6 instructions)
  let humanScore = 0;
  let computerScore = 0;

  // Step 5: playRound (moved inside playGame per Step 6 instructions)
  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
      console.log(`It's a tie! You both chose ${capitalize(humanChoice)}.`);
      return;
    }

    const humanWins =
      (humanChoice === "rock"     && computerChoice === "scissors") ||
      (humanChoice === "paper"    && computerChoice === "rock")     ||
      (humanChoice === "scissors" && computerChoice === "paper");

    if (humanWins) {
      humanScore++;
      console.log(`You win! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}.`);
    } else {
      computerScore++;
      console.log(`You lose! ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}.`);
    }

    console.log(`Score → You: ${humanScore} | Computer: ${computerScore}`);
  }

  // Play 5 rounds
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());

  // Declare overall winner
  console.log("─────────────────────────");
  if (humanScore > computerScore) {
    console.log(`You win the game! Final score → You: ${humanScore} | Computer: ${computerScore}`);
  } else if (computerScore > humanScore) {
    console.log(`Computer wins the game! Final score → You: ${humanScore} | Computer: ${computerScore}`);
  } else {
    console.log(`It's a draw! Final score → You: ${humanScore} | Computer: ${computerScore}`);
  }
}

playGame();