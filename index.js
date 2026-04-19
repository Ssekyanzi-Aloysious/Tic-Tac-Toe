const display = document.querySelector(".display");
//Player Choose empty cell and mark 0
const btns = document.querySelectorAll(".cell");
btns.forEach((btn) => {
  btn.addEventListener("click", handleClick);
});

function handleClick(event) {
  event.target.textContent = "O";
  event.target.classList.remove("free");
  event.target.removeEventListener("click", handleClick);
  checkWin();
  if(checkWin()){
    return;
  }

  //if no empty cell -game end in a tie

  let freeCells = checkFreeCell();
  if (freeCells) {
  } else {
    console.log("Stop. its a Tie");
    display.textContent = "Game Over: It's a TIE!!!"
  }
  computerMove();
  checkCompWin();
}

//check win conditions -|- player wins

function checkWin() {
  const c1 = document.querySelector("#c1").textContent;
  const c2 = document.querySelector("#c2").textContent;
  const c3 = document.querySelector("#c3").textContent;
  const c4 = document.querySelector("#c4").textContent;
  const c5 = document.querySelector("#c5").textContent;
  const c6 = document.querySelector("#c6").textContent;
  const c7 = document.querySelector("#c7").textContent;
  const c8 = document.querySelector("#c8").textContent;
  const c9 = document.querySelector("#c9").textContent;

  if (
    //winning rows -> 1.2.3 -- 4.5.6 -- 7.8.9
    (c1 === "O" && c2 === "O" && c3 === "O") ||
    (c4 === "O" && c5 === "O" && c6 === "O") ||
    (c7 === "O" && c8 === "O" && c9 === "O") ||
    //winning columns -> 1.4.7 -- 2.5.8 -- 3.6.9
    (c1 === "O" && c4 === "O" && c7 === "O") ||
    (c2 === "O" && c5 === "O" && c8 === "O") ||
    (c3 === "O" && c6 === "O" && c9 === "O") ||
    //winning diagonals -> 1.5.9 -- 3.5.7
    (c1 === "O" && c5 === "O" && c9 === "O") ||
    (c3 === "O" && c5 === "O" && c7 === "O")
  ) {
    console.log("Player wins!");
     display.textContent = "YOU WIN!!!"
    btns.forEach((btn) => btn.removeEventListener("click", handleClick));
    return true;
  }
  else return false;
}

//check if There is any empty cell

function checkFreeCell() {
  const c1 = document.querySelector("#c1").textContent;
  const c2 = document.querySelector("#c2").textContent;
  const c3 = document.querySelector("#c3").textContent;
  const c4 = document.querySelector("#c4").textContent;
  const c5 = document.querySelector("#c5").textContent;
  const c6 = document.querySelector("#c6").textContent;
  const c7 = document.querySelector("#c7").textContent;
  const c8 = document.querySelector("#c8").textContent;
  const c9 = document.querySelector("#c9").textContent;

  //the cells have spaces " " in the html hence not empty strings ""
  if (
    c1 == " " ||
    c2 == " " ||
    c3 == " " ||
    c4 == " " ||
    c5 == " " ||
    c6 == " " ||
    c7 == " " ||
    c8 == " " ||
    c9 == " "
  ) {
    return true;
  } else {
    return false;
  }
}

//computer choose a random free cell
function computerMove(){
  let availableCells = document.querySelectorAll(".free");
  
  let randomIndex = Math.floor(Math.random()*availableCells.length);
  availableCells[randomIndex].textContent = "X";
  availableCells[randomIndex].style.backgroundColor = "red";
  availableCells[randomIndex].classList.remove("free");
  availableCells[randomIndex].removeEventListener("click",handleClick);
   console.log(availableCells[randomIndex].id);
   
};

//check win conditions -|- computer wins
function checkCompWin(){
  const c1 = document.querySelector("#c1").textContent;
  const c2 = document.querySelector("#c2").textContent;
  const c3 = document.querySelector("#c3").textContent;
  const c4 = document.querySelector("#c4").textContent;
  const c5 = document.querySelector("#c5").textContent;
  const c6 = document.querySelector("#c6").textContent;
  const c7 = document.querySelector("#c7").textContent;
  const c8 = document.querySelector("#c8").textContent;
  const c9 = document.querySelector("#c9").textContent;

  if (
    //winning rows -> 1.2.3 -- 4.5.6 -- 7.8.9
    (c1 === "X" && c2 === "X" && c3 === "X") ||
    (c4 === "X" && c5 === "X" && c6 === "X") ||
    (c7 === "X" && c8 === "X" && c9 === "X") ||
    //winning columns -> 1.4.7 -- 2.5.8 -- 3.6.9
    (c1 === "X" && c4 === "X" && c7 === "X") ||
    (c2 === "X" && c5 === "X" && c8 === "X") ||
    (c3 === "X" && c6 === "X" && c9 === "X") ||
    //winning diagonals -> 1.5.9 -- 3.5.7
    (c1 === "X" && c5 === "X" && c9 === "X") ||
    (c3 === "X" && c5 === "X" && c7 === "X")
  ) {
    console.log("Computer wins!");
     display.textContent = "YOU LOSE!!!"
    btns.forEach((btn) => btn.removeEventListener("click", handleClick));
  }
}

const restartBtn = document.querySelector(".restartBtn");
restartBtn.addEventListener("click",()=>{
  const cells = document.querySelectorAll(".cell");
  cells.forEach(cell=>{
    cell.textContent = " ";
    cell.style.backgroundColor = "white"
    cell.classList = "cell free";
    cell.addEventListener("click",handleClick);
  })
 
  
})