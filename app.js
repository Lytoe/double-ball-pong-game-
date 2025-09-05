//general canvas
let canvas = document.querySelector("canvas");
let ctx =  canvas.getContext("2d");



let width = canvas.width;
let height = canvas.height;

//ball info
const Ball_size =5;
let ballPosition1 = {x:15,y:15};
let ballPosition2 = {x:10,y:10}
//paddle info

const paddle_width = 5;
const paddle_height = 20;
const paddle_offset =10;


let leftPaddleTop = 10;
let rightPaddleTop =30;

document.addEventListener("mousemove",e=>{
    rightPaddleTop = e.y -canvas.offsetTop;
});


//movement
let xspeed = 3;
let yspeed =5;
let xxspeed = 4;
let yyspeed =4;


//main function
function draw(){

    ctx.fillStyle ="black";
    ctx.fillRect(0,0,width,height);
    
    ctx.fillStyle = "red";
    ctx.fillRect(ballPosition1.x,ballPosition1.y,Ball_size,Ball_size);

    ctx.fillStyle = "Blue";
    ctx.fillRect(ballPosition2.x,ballPosition2.y,Ball_size,Ball_size);
    //left paddle 
    ctx.fillStyle = "white";
    ctx.fillRect(paddle_offset,leftPaddleTop,paddle_width,paddle_height);
    //right paddle 
    ctx.fillRect(
        width-paddle_offset-paddle_width,
        rightPaddleTop,
        paddle_width,
        paddle_height
    )
};


//updating the movement
function updateB1(){
    ballPosition1.x += xspeed;
    ballPosition1.y += yspeed;
};
//update second ball
function updateB2(){
    ballPosition2.x +=xxspeed;
    ballPosition2.y+=yyspeed;
}


function gameLoop(){
    draw();
    updateB1();
    updateB2();
    checkColission();
    checkBallCollision()
    requestAnimationFrame(gameLoop);
};

function checkColission(){
    let BALL1 ={
        left : ballPosition1.x,
        right : ballPosition1.x + Ball_size,
        top : ballPosition1.y,
        bottom : ballPosition1.y + Ball_size
    };

    let leftPaddle = {
        left:paddle_offset,
        right :paddle_offset+paddle_width,
        top: leftPaddleTop,
        bottom: leftPaddleTop+paddle_height
    };

    let rightPaddle = {
        left: width - paddle_width - paddle_offset,
        right:width- paddle_offset,
        top:rightPaddleTop,
        bottom:rightPaddleTop +paddle_height
    };
    let BALL2={
        left : ballPosition2.x,
        right : ballPosition2.x + Ball_size,
        top : ballPosition2.y,
        bottom : ballPosition2.y + Ball_size
    };

    if (checkPaddlecolission1(BALL1, leftPaddle)){
        //if the fucntion returns true means the colissuion has happened
        xspeed = Math.abs(xspeed);
    }
    if (checkPaddlecolission1(BALL1,rightPaddle)){
        xspeed = -Math.abs(xspeed);
    }
    if(checkPaddleCollision2(BALL2,leftPaddle)){
        xxspeed = Math.abs(xxspeed);
    }
    if (checkPaddleCollision2(BALL2,rightPaddle)){
        xxspeed = -Math.abs(xxspeed);
    }


    //ball 1 egdes to walls :
    if (BALL1.left < 0 || BALL1.right > width)
        xspeed = -xspeed;
    if (BALL1.bottom > height||BALL1.top <0)
        yspeed = -yspeed;

    //ball2 edges to walls:
    if (BALL2.left < 0 || BALL2.right > width)
        xxspeed = -xxspeed;
    if (BALL2.bottom > height||BALL2.top <0)
        yyspeed = -yyspeed;
};


//ball to right paddle collission
    function checkPaddlecolission1(BALL1, paddle){
        return(
            BALL1.left < paddle.right &&
            BALL1.right  > paddle.left &&
            BALL1.top    < paddle.bottom &&
            BALL1.bottom > paddle.top
        );
    }
    function checkPaddleCollision2(BALL2, paddle){
        return(
            BALL2.left < paddle.right &&
            BALL2.right  > paddle.left &&
            BALL2.top    < paddle.bottom &&
            BALL2.bottom > paddle.top
        );
    };



function checkBallCollision() {
    let dx = ballPosition1.x - ballPosition2.x;
    let dy = ballPosition1.y - ballPosition2.y;
    let distance = Math.sqrt(dx*dx + dy*dy);

    if (distance < Ball_size) {
        xspeed = -xspeed;
        yspeed = -yspeed;
        xxspeed = -xxspeed;
        yyspeed = -yyspeed;
    };
};


gameLoop();
