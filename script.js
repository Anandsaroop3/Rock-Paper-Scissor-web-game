let userScore = 0;
let computerScore = 0;


const choices = document.querySelectorAll(".game-button");

choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click", async ()=>{
        console.log("Choice was clicked")
        let clickedElement = choice.getAttribute("id");
        console.log(clickedElement);
        let computer;
        computer = await computerChance();
        

        ScoreUpdate(clickedElement,computer);
        messageBox();


    })
})


async function computerChance(){
        let choices = ["rock","paper","scissor"]
        let randomChoice = Math.floor(Math.random()*3);
        let choice = choices[randomChoice];

        console.log(choice);
        let choiceBox = document.querySelector(`#${choice}`);

        await new Promise((resolve,fail)=>{setTimeout(resolve,50)})
        choiceBox.style.borderColor = "red"; 
        await new Promise((resolve,fail)=>{setTimeout(resolve,200)})
        choiceBox.style.borderColor = ""; 
        

        return choice;

}   

function ScoreUpdate(User,computer){
            
        if((User==="rock" && computer==="scissor") || (User==="paper" && computer==="rock") || (User==="scissor" && computer==="paper")){
            document.querySelector(".us").innerHTML = ++userScore;
            console.log("User Score Updated : "+ userScore);
        }
        else if((computer==="rock" && User==="scissor") || (computer==="paper" && User==="rock") || (computer==="scissor" && User==="paper")){
            document.querySelector(".comp").innerHTML = ++computerScore;
            console.log("Computer Score Updated : "+ computerScore);
        }

}
function messageBox(){
    let mBox = document.querySelector("#message");
    if(userScore > computerScore){
        mBox.style.backgroundColor ="green";
        mBox.style.width ="";
        mBox.innerHTML ="Congrats! You Rock";
    }
    else if(userScore < computerScore){
        mBox.style.backgroundColor ="red";
        mBox.style.width ="20rem";
        mBox.innerHTML ="OOPS! You are in red Zone";
        
    }
    else{
        mBox.style.backgroundColor ="gray";
        mBox.style.width ="";
        
        mBox.innerHTML ="Match Ties!";
    }
}

