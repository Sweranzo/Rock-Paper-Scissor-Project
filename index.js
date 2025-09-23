let computerScore = 0;
let humanScore = 0;
let roundCount = 0;
let finalResult = ''; 


const humanMovesButtons = document.querySelectorAll('button'); 

humanMovesButtons.forEach(button => button.addEventListener('click', playGame));

function getComputerChoice(computerMove){

    computerMove = Math.floor(Math.random() *10); 
    //console.log(computerMove);

    if (computerMove <= 4){
        computerMove = 'rock';
        //console.log('rock');
    }else if (computerMove <= 7){
        computerMove ='paper';
        //console.log('paper');
    }else if (computerMove <= 10){
        computerMove ='scissor';
        //console.log('scissor');
    }

        return computerMove;
}

function playGame(e){

    let computerMove = getComputerChoice();
    let humanMove = event.target.textContent;
    let result ='';
    let para = document.querySelector('.para');
   
    
    if (humanMove === computerMove) {
        result = 'tie'; 
        console.log('tie');
    }else if(humanMove  === 'paper' && computerMove === 'rock' || humanMove === 'rock' && computerMove === 'scissor' || humanMove === 'scissor' && computerMove === 'paper'){

        result ='you won!';
        console.log('you won!');
    }else {
        result ='computer won';
        console.log('computer won!');
    } 
    if (result === 'you won!') {

        humanScore ++; 
    }else if (result === 'computer won'){
        
        computerScore ++;
    
    }

    roundCount ++; 
    console.log(roundCount);
    
    para.textContent = `you choose ${humanMove} and computer choose ${computerMove} therefore ${result}.\nhuman: ${humanScore}
computer:${computerScore}`;
    
    if (humanScore > computerScore) {
        finalResult ='Human Won!';
     }else if (humanScore === computerScore){
        finalResult ='Its a Tie';
     } else { finalResult = 'Computer Won';}
    if (roundCount === 5){
     alert(`Final score is:\nHuman score:${humanScore}\nComputer score:${computerScore}\n${finalResult}`);
     humanScore = 0;
     computerScore = 0;
     roundCount = 0;
    }  
    return {computerMove, result, humanMove};
} 



 




