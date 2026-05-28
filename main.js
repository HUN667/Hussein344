
score = JSON.parse(localStorage.getItem("score")) || {

            wins:0 ,
            losses: 0,
            ties: 0
           };

            document.querySelector(".js-score").innerHTML = "Wins: " + score.wins + " Losses: " + score.losses + " Ties: " + score.ties;



function computermove(){
    const randomNumber = Math.random();
    const result ='';
    if (randomNumber < 1/3){
        computerplay = "rock";
    }
    else if (randomNumber <= 2/3){
        computerplay = "paper";
    }
    else {
        computerplay = "scissors";
    }
}


function playerMoveRock(){
    
    if (playerplay === "rock" && computerplay === "rock"){
            result = "you tied!";
        }
    else if (playerplay === "rock" && computerplay === "paper"){
            result = "you won!";
        }
        else{
            result = "you lost!";
        }
                     document.querySelector(".js-result").innerHTML = result;

        console.log(result);}        

    
function playerMovePaper(){
            if (playerplay === "paper" && computerplay === "rock"){
                result = "you won!";
            }
            else if (playerplay === "paper" && computerplay === "paper"){
                result = "you tied!";
            }
            else{
                result = "you lost!";
            }
                 document.querySelector(".js-result").innerHTML = result;

            console.log(result);
            }

function playerMoveScissors(){

        

                if (playerplay === "scissors" && computerplay === "rock"){
                    result = "you lost!";
                }
                else if (playerplay === "scissors" && computerplay === "paper"){
                    result = "you won!";
                }
                else{
                    result = "you tied!";
                }
                 document.querySelector(".js-result").innerHTML = result;
console.log(result);
            }
           
           function updateScore(){
            if (result === "you won!"){
                score.wins++;
            }
            else if (result === "you lost!"){
                score.losses++;
            }
            else{
                score.ties++;
            }
                        document.querySelector(".js-score").innerHTML = "Wins: " + score.wins + " Losses: " + score.losses + " Ties: " + score.ties;

            console.log("Wins: " + score.wins + " Losses: " + score.losses + " Ties: " + score.ties);
 localStorage.setItem("score", JSON.stringify(score));
        }       

function resetScore(){
    score.wins = 0;
    score.losses = 0;
    score.ties = 0;
    document.querySelector(".js-score").innerHTML = "Wins: " + score.wins + " Losses: " + score.losses + " Ties: " + score.ties;
    console.log("Wins: " + score.wins + " Losses: " + score.losses + " Ties: " + score.ties);
}

       

