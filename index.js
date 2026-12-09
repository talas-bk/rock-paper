
function getComputerChoice() {
    const computerRandom = Math.random();
    if (computerRandom >= 0 && computerRandom < 1 / 3) {
        return 'rock'
    } else if (computerRandom >= 1 / 3 && computerRandom < 2 / 3) {
        return 'paper'
    } else if(computerRandom >= 2 / 3 && computerRandom < 1) {
        return 'scissor'
    };
};

function getHumanChoice() {
    const choices = ['rock', 'paper', 'scissor'];
    const userInput = prompt('Enter rock ,paper or scissors:');

    if (userInput === null) {
        console.log('Game cancelled');
        return null;
    }

    if (userInput === '') {
        alert('Please type something.');
        return null;
    }

    if (choices.includes(userInput)) {
        return userInput;
    }

    alert('Please enter rock, paper, or scissor.');
    return null;
};


function playGame() {

    let humanScore = 0;
    let computerScore = 0;
    let ties = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            ties++;
            console.log(`Tie! You both chose ${humanChoice}.`);
        } else if( (humanChoice === 'rock' && computerChoice === 'scissor') || 
                   (humanChoice === 'paper' && computerChoice === 'rock') || 
                   (humanChoice === 'scissor' && computerChoice === 'paper')
        ) {
            humanScore++;
            console.log(`You win this round: ${humanChoice} beats ${computerChoice}.`);
        } else {
            computerScore++;
            console.log(`Computer wins this round: ${computerChoice} beats ${humanChoice}.`);
        }

        console.log(`Score — You: ${humanScore}, Computer: ${computerScore}`);
    }

    for (let round = 1; round <= 5; round++) {
        console.log(`Round ${round}`);
        const humanChoice = getHumanChoice();

        if (humanChoice === null) {
            return;
        }

        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }

    if (humanScore > computerScore) {
        console.log(`You win the game! Final score: ${humanScore}–${computerScore}`);
    } else if (computerScore > humanScore) {
        console.log(`Computer wins the game! Final score: ${computerScore}–${humanScore}`);
    } else {
        console.log(`The game is a tie! Final score: ${humanScore}–${computerScore}`);
    }

    console.log(`Tied rounds: ${ties}`);
}

// playGame()
