const board= document.querySelector('.board');
const startButton= document.querySelector(".btn-start");
const modal=document.querySelector(".modal");
const startGameModal=document.querySelector(".start-game");
const gameOverModal=document.querySelector(".game-over");
const restartButton=document.querySelector(".btn-restart");

const highScoreElement=document.querySelector("#high-score");
const scoreElement=document.querySelector("#score");
const timeElement=document.querySelector("#time");

const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");
const upBtn = document.querySelector(".up");
const downBtn = document.querySelector(".down");
const pauseBtn = document.querySelector(".pause");


const blockHeight = 30;
const blockWidth = 30;

let highScore=localStorage.getItem("highscore")||0;
let score=0;
let time='00:00';

highScoreElement.innerText=highScore;
timeElement.innerText=time;
highScoreElement.innerText=highScore;

const cols= Math.floor(board.clientWidth/blockWidth);
const rows= Math.floor(board.clientHeight/blockHeight);

let intervalId=null;
let timerIntervalId=null;
let ispaused=false;

let food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}

const blocks=[];
let snake=[{x:1,y:3}];

let direction='down';

for(let row=0;row<rows;row++){
    for(let col=0;col<cols;col++){
        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row}-${col}`]=block;
    }
}

function render(){
    let head=null;

    blocks[`${food.x}-${food.y}`].classList.add("food");

    if(direction==="left"){
        head={x:snake[0].x,y:snake[0].y-1}
    }else if(direction==="right"){
        head={x:snake[0].x,y:snake[0].y+1}
    }else if(direction==="down"){
        head={x:snake[0].x+1,y:snake[0].y}    
    }else if(direction==="up"){
        head={x:snake[0].x-1,y:snake[0].y}
    }

    /*wall collision logic*/
    if(head.x<0||head.x>=rows||head.y<0||head.y>=cols){
        stopTimers();
        modal.style.display="flex";
        startGameModal.style.display="none";
        gameOverModal.style.display="flex";
        return;
    }

    /*food consume logic*/
    if(head.x==food.x && head.y==food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);

        score += 10;
        scoreElement.innerText = score;

        if(score>highScore){
            highScore=score;
            localStorage.setItem("highscore",highScore.toString());
        }
    }

    snake.forEach((segment)=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    snake.unshift(head);
    snake.pop()
    snake.forEach((segment)=>{
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}

function startGameLoop(){
    intervalId= setInterval(()=>{
        render();
    },300);
}

function startClock(){
    timerIntervalId = setInterval(()=>{
        let [min,sec] = time.split(":").map(Number);
        if(sec==59){
            min+=1;
            sec=0;
        }else{
            sec+=1;
        }
        time=`${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
        timeElement.innerText=time;
    },1000);
}

function stopTimers(){
    clearInterval(intervalId);
    clearInterval(timerIntervalId);
}

startButton.addEventListener("click",()=>{
    modal.style.display = "none";
    startGameLoop();
    startClock();
});

restartButton.addEventListener("click",restartGame);

function restartGame(){
    stopTimers();
    blocks[`${food.x}-${food.y}`].classList.remove("food");  
    snake.forEach((segment)=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });  
    score =0;
    time ='00:00';

    ispaused=false;

    scoreElement.innerText = score;
    timeElement.innerText = time;


    modal.style.display = "none";
    direction="down";
    snake=[{x:1,y:3}];
    food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
    startGameLoop();
    startClock();
}

function changeDirection(newDirection){
    if(ispaused===false){
        direction = newDirection;
    }
}

addEventListener("keydown",(event)=>{
    if(ispaused===false){
        if(event.key=="ArrowUp"){
            changeDirection("up");
        }else if(event.key=="ArrowRight"){
            changeDirection("right");
        }else if(event.key=="ArrowDown"){
            changeDirection("down");
        }else if(event.key=="ArrowLeft"){
            changeDirection("left");
        }
    }
    if(event.key==" "){
        event.preventDefault();
        if(modal.style.display==="none"){
            if(ispaused===false){
                stopTimers();
                ispaused=true;
            }else{
                startGameLoop();
                startClock();
                ispaused=false;
            }
        }
    }
});

function togglePause(){
    if(modal.style.display==="none"){
        if(ispaused===false){
            stopTimers();
            ispaused=true;
        }else{
            startGameLoop();
            startClock();
            ispaused=false;
        }
    }
}

leftBtn.addEventListener("click",()=>{
    changeDirection("left");
});

rightBtn.addEventListener("click",()=>{
    changeDirection("right");
});

upBtn.addEventListener("click",()=>{
    changeDirection("up");
});

downBtn.addEventListener("click",()=>{
    changeDirection("down");
});

pauseBtn.addEventListener("click",()=>{
    togglePause();
});
