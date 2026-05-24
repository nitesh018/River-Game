// script.js

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");

let player = {
    x:180,
    y:520,
    width:40,
    height:40,
    color:"red"
};

let boats = [];
let score = 0;
let gameOver = false;

// create boats
function createBoat(){

    let width = 80;

    let x = Math.random() * (canvas.width - width);

    boats.push({
        x:x,
        y:-20,
        width:width,
        height:20,
        speed:2 + Math.random() * 3
    });
}

// draw player
function drawPlayer(){

    ctx.fillStyle = player.color;

    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );
}

// draw boats
function drawBoats(){

    ctx.fillStyle = "brown";

    boats.forEach((boat)=>{

        ctx.fillRect(
            boat.x,
            boat.y,
            boat.width,
            boat.height
        );
    });
}

// move boats
function updateBoats(){

    boats.forEach((boat)=>{

        boat.y += boat.speed;

        // collision
        if(
            player.x < boat.x + boat.width &&
            player.x + player.width > boat.x &&
            player.y < boat.y + boat.height &&
            player.y + player.height > boat.y
        ){
            gameOver = true;
        }

        // score
        if(boat.y > canvas.height){

            score++;

            scoreText.innerText = score;
        }

    });

    boats = boats.filter(
        boat => boat.y < canvas.height + 50
    );
}

// move left
function moveLeft(){

    if(player.x > 0){

        player.x -= 25;
    }
}

// move right
function moveRight(){

    if(player.x + player.width < canvas.width){

        player.x += 25;
    }
}

// keyboard support
document.addEventListener("keydown",(e)=>{

    if(e.key === "ArrowLeft"){

        moveLeft();
    }

    if(e.key === "ArrowRight"){

        moveRight();
    }
});

// game loop
function gameLoop(){

    if(gameOver){

        alert("Game Over");

        location.reload();

        return;
    }

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawPlayer();

    drawBoats();

    updateBoats();

    requestAnimationFrame(gameLoop);
}

// create boats every second
setInterval(createBoat,1000);

gameLoop();