
    const buttons = document.querySelectorAll('.btns');
    const restartBtn = document.querySelector('.restart');
    const playBtn = document.querySelector('.play');
    const papentDiv = document.querySelector('.parent');
    const conteinerSpan = document.querySelector('.spans')
    
    const results = document.createElement('p');
    const final = document.createElement('span')
    const roundGame = document.createElement('p');
    const winners = document.createElement('p');
    const count = document.createElement('span');
    const tiesRound = document.createElement('span');

    final.setAttribute('style', 'margin-right:20px')
    results.setAttribute('style', 'font-size: 20px');
    winners.setAttribute('style', 'font-size:28px','color:grey');


function getComputerChoice() {
    const computerRandom = Math.random();
    if (computerRandom >= 0 && computerRandom < 1 / 3) {
        return 'Rock'
    } else if (computerRandom >= 1 / 3 && computerRandom < 2 / 3) {
        return 'Paper'
    } else if(computerRandom >= 2 / 3 && computerRandom < 1) {
        return 'Scissor'
    };
};

 let humanScore = 0;
 let computerScore = 0;

function playGame() {

    let ties = 0;
    let round = 0;
  
  function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            ties++;
            results.textContent = `Tie! You both chose ${humanChoice}.`;
            papentDiv.insertAdjacentElement('afterbegin',results)

        } else if( (humanChoice === 'Rock' && computerChoice === 'Scissor') || 
                   (humanChoice === 'Paper' && computerChoice === 'Rock') || 
                   (humanChoice === 'Scissor' && computerChoice === 'Paper')
        ) {
            humanScore++;
            results.textContent = `You win this round: ${humanChoice} beats ${computerChoice}.`;
            papentDiv.insertAdjacentElement('afterbegin',results)

        } else {
            computerScore++;
            results.textContent = `Computer wins this round: ${computerChoice} beats ${humanChoice}.`;
            papentDiv.insertAdjacentElement('afterbegin',results)
        }
};

buttons.forEach((el) => {
    el.addEventListener('click', () => {

        if (round >= 5) {
            return;
        };
          round++;

        roundGame.textContent = `Round ${round}`;
        papentDiv.insertAdjacentElement('beforebegin',roundGame)
   
        playRound(el.id, getComputerChoice())

        if (round === 5) {
           setTimeout(() => {
            if (humanScore > computerScore) {
               winners.textContent = `You win the game! Final score: ${humanScore}–${computerScore}`;
            } else if (computerScore > humanScore) {
               winners.textContent = `Computer wins the game! Final score: ${computerScore}–${humanScore}`;
            } else {
               winners.textContent = `The game is a tie! Final score: ${humanScore}–${computerScore}`;
            }

            final.textContent = `Score — You: ${humanScore}, Computer: ${computerScore}`;
            tiesRound.textContent = `Tied ${ties} time`;
            papentDiv.insertAdjacentElement('afterbegin',winners);
            conteinerSpan.append(final)  
            conteinerSpan.append(tiesRound);

            results.remove()

           },1200)

        }
    });
 });

};

let isRunning = false;

function clickBtn() {
   let countNum = 0;

   if (isRunning) return;
      isRunning = true
 
   let interval = setInterval(() => {
        if (countNum >= 3) {
            return;
        }
         countNum++;

         count.textContent = countNum;
         papentDiv.append(count);

          if (countNum === 3) {
           clearInterval(interval)

           setTimeout(() => {
             count.textContent = 'Game Start';
            },1000)

            setTimeout(() => {
              count.remove(); 
              playGame();
            },2000)
         }

    },800);

}

playBtn.addEventListener('click', clickBtn)

restartBtn.addEventListener('click', () => {
    window.location.reload()
})