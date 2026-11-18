"use strict"
//let's try to make pool

let whiteBall = {
    x: 100,
    y: 200,
    s: 50,
    fill: 240,
    velocity: {
        x: 8,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}

let blackBall = {
    x: 300,
    y: 200,
    s: 50,
    fill: 10,
    velocity: {
        x: 3,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}



function setup() {
    createCanvas(1200, 400);
}

function draw() {
    background(220);
    moveBall(blackBall);
    moveBall(whiteBall);
    overlapBall(whiteBall, blackBall);
    drawBall(blackBall);
    drawBall(whiteBall);

}

function drawBall(ball) {
    push();
    strokeWeight(2);
    fill(ball.fill)
    ellipse(ball.x, ball.y, ball.s)
    pop();
}

function moveBall(ball) {
    ball.x += ball.velocity.x
    ball.y += ball.velocity.y
    ball.velocity.x *= ball.acceleration.z
    ball.velocity.y *= ball.acceleration.z
}

function overlapBall(ball1, ball2) {
    let d = dist(ball1.x, ball1.y, ball2.x, ball2.y)
    let overlap = (d < ball1.s / 2 + ball2.s / 2);
    if (overlap) {
        const k = ball1.velocity.x
        const j = ball2.velocity.x
        ball1.velocity.x = j - 0.1
        ball2.velocity.x += k - 0.1

    }


}