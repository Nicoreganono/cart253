"use strict"
//let's try to make pool
let table = {
    x: 50,
    y: 50,
    l: 400,
    h: 600,
    fill: "green",
}
let whiteBall = {
    x: 250,
    y: 200,
    s: 20,
    fill: 240,
    velocity: {
        x: 50,
        y: 10,
    },
    acceleration: {
        z: 0.98
    }
}
let balls = []
function createBall() {
    const newBall = {
        x: 250,
        y: 500,
        s: 20,
        fill: 10,
        velocity: {
            x: 0,
            y: 0,
        },
        acceleration: {
            z: 0.98
        }
    };
    return newBall;
}


function setup() {
    createCanvas(500, 700);
}

function draw() {
    background(220);
    drawTable();
    const ball = createBall();
    balls.push(ball);
    if (balls.length < 15) {

    }
    for (let ball of balls) {
        moveBall(ball);
        overlapBall(whiteBall, ball);
        drawBall(ball);
    }

    moveBall(whiteBall);
    drawBall(whiteBall);


}
function drawTable() {
    push();
    noStroke();
    fill(table.fill);
    rect(table.x, table.y, table.l, table.h);
    pop();

}
//allow the ball to appear
function drawBall(ball) {
    push();
    strokeWeight(2);
    fill(ball.fill)
    ellipse(ball.x, ball.y, ball.s)
    pop();
}
//allow the balls to move
function baseBall(ball) {
    ball.velocity.x = random(-100, 100);
    ball.velocity.y = random(-100, 100);
}

function moveBall(ball) {

    ball.x += ball.velocity.x
    ball.y += ball.velocity.y
    ball.velocity.x *= ball.acceleration.z
    ball.velocity.y *= ball.acceleration.z
    if (ball.x - 10 <= table.x) {
        ball.x = table.x + 10
        ball.velocity.x *= -1
    }
    if (ball.x + 10 >= table.x + 400) {
        ball.x = table.x + 390
        ball.velocity.x *= -1
    }
    if (ball.y - 10 <= table.y) {
        ball.y = table.y + 10
        ball.velocity.y *= -1
    }
    if (ball.y + 10 >= table.y + 600) {
        ball.y = table.y + 590
        ball.velocity.y *= -1
    }
}

//Make a basic physics equation (even though this probably isn't the formula, it works)
function overlapBall(ball1, ball2) {
    let d = dist(ball1.x, ball1.y, ball2.x, ball2.y)
    let overlap = (d < ball1.s / 2 + ball2.s / 2);
    if (overlap) {
        //establish the initial velocities to make them into constants
        const k = ball1.velocity.x
        const j = ball2.velocity.x
        const h = ball1.velocity.y
        const g = ball2.velocity.y
        //swap out the velocities
        ball1.velocity.x = j
        ball2.velocity.x = k
        ball1.velocity.y = g
        ball2.velocity.y = h
    }
}