let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newGame = document.querySelector("#new-game");

let turn0 = true; //playerX, player0

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const btnDisable = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulation winner is Player ${winner}`;
    msgContainer.classList.remove("hide");
}

const checkWinner = ()=>{
    for(let pattern of winPatterns){        
        let patval1 = boxes[pattern[0]].innerText; 
        let patval2 = boxes[pattern[1]].innerText;
        let patval3 = boxes[pattern[2]].innerText;

        if(patval1 != "" && patval2 != "" && patval3 != ""){
            if(patval1 === patval2 && patval2 ===patval3){
                // console.log(`Winner is the player ${patval1}`);
                showWinner(patval1);
                btnDisable();
            }
        }
    }

}


const drawCase= ()=>{
        msg.innerText= "THE GAME HAS BEEN DRAW PLAY NEW GAME.";
        msgContainer.classList.remove("hide");
        btnDisable();
}


let count=0;

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("button is clicked.");
        
        if(turn0){ 
            //turn0 player O
            box.innerHTML = "<span style='color: Black'>O</span>";            
            turn0 = false;       
        } else{ //player X turnty
            box.innerText = "X";
            turn0 = true;
        }

        box.disabled =true;
        count++;


        let iswinner= checkWinner();
        if(count ===9 && !iswinner){
            drawCase();
        }
    })    
});

const resetgame = ()=> {
    turn0 = true;
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    })
        msgContainer.classList.add("hide");
        count =0;
    }


newGame.addEventListener("click", resetgame);
resetBtn.addEventListener("click", resetgame);

