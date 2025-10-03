function getComputerChoice() 
{
let num=  Math.random();

if(num<=0.33)
{
    return "rock";
}
else if(num>0.33 && num<0.66)
{
    return "paper";
}

else if(num>=0.66 && num<=0.99)
{
    return "scissors";
}
}


function playGame()
{
    
// let computerChoice = getComputerChoice();


function getHumanChoice()
{
   return prompt("Enter your choice:");
}

//   let humanChoice = getHumanChoice();

  let humanScore= 0;
  let computerScore= 0;
  
  
  function playround(humanChoice, computerChoice)
  {
      humanChoice = humanChoice.toLowerCase();
      computerChoice = computerChoice.toLowerCase();
      
      
      if(humanChoice === computerChoice)
      {
          console.log("Its a draw");
      }
      
      else if
      (
      (humanChoice === "paper" && computerChoice === "rock")||
      (humanChoice === "scissors" && computerChoice === "paper")||
      (humanChoice === "rock" && computerChoice === "scissors")
      ) 
    {
        humanScore++;
        console.log(`Human wins ${humanChoice} beats ${computerChoice}`);
    }
      
    else
    {
        computerScore++;
        console.log(`Computer wins ${computerChoice} beats ${humanChoice}`);
    }
  }
  for(int i=1; i<=5; i++)
  {
  const computerChoice= getComputerChoice();
  const humanChoice =getHumanChoice();
  playround(humanChoice, computerChoice);
  }
}

playGame();
  