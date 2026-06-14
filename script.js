const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let board = ["","","","","","","","",""];
let gameActive = true;

let xScore = localStorage.getItem("xScore") || 0;
let oScore = localStorage.getItem("oScore") || 0;

document.getElementById("xScore").textContent = xScore;
document.getElementById("oScore").textContent = oScore;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell=>{
    cell.addEventListener("click",cellClick);
});

function cellClick(){
    const index = this.dataset.index;

    if(board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    this.textContent = currentPlayer;

    checkWinner();
}

function checkWinner(){

    let won = false;

    winPatterns.forEach(pattern=>{
        const [a,b,c] = pattern;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ){
            won = true;
        }
    });

    if(won){
        statusText.textContent = `${currentPlayer} Wins!`;

        if(currentPlayer==="X"){
    xScore++;
    localStorage.setItem("xScore", xScore);
    document.getElementById("xScore").textContent = xScore;
}else{
    oScore++;
    localStorage.setItem("oScore", oScore);
    document.getElementById("oScore").textContent = oScore;
}

        gameActive = false;
        return;
    }

    if(!board.includes("")){
        statusText.textContent = "Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer==="X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer} Turn`;
}

function restartGame(){
    board = ["","","","","","","","",""];
    gameActive = true;
    currentPlayer = "X";

    statusText.textContent = "Player X Turn";

    cells.forEach(cell=>{
        cell.textContent = "";
    });
}
document.getElementById("themeBtn")
.addEventListener("click",()=>{
document.body.classList.toggle("light");
});
function resetScores(){
    xScore = 0;
    oScore = 0;

    localStorage.setItem("xScore", 0);
    localStorage.setItem("oScore", 0);

    document.getElementById("xScore").textContent = 0;
    document.getElementById("oScore").textContent = 0;
}