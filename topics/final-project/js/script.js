"use strict"
//let's try to make pool
//set the table, so to speak
let table = {
    x: 50,
    y: 50,
    l: 400,
    h: 600,
    fill: "green",
}
//make the "white ball"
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
//make the 8 ball
let blackBall = {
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
}
//make the first set of balls
let ball1 = {
    x: 250,
    y: 465,
    s: 20,
    fill: "yellow",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball2 = {
    x: 270,
    y: 500,
    s: 20,
    fill: "blue",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball3 = {
    x: 290,
    y: 535,
    s: 20,
    fill: "red",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball4 = {
    x: 250,
    y: 535,
    s: 20,
    fill: "purple",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball5 = {
    x: 210,
    y: 535,
    s: 20,
    fill: "orange",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball6 = {
    x: 230,
    y: 500,
    s: 20,
    fill: "green",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball7 = {
    x: 260,
    y: 517.5,
    s: 20,
    fill: "brown",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
//make the second set of balls
let ball9 = {
    x: 260,
    y: 482.5,
    s: 20,
    fill: "yellow",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball10 = {
    x: 280,
    y: 517.5,
    s: 20,
    fill: "blue",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball11 = {
    x: 270,
    y: 535,
    s: 20,
    fill: "red",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball12 = {
    x: 230,
    y: 535,
    s: 20,
    fill: "purple",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball13 = {
    x: 220,
    y: 517.5,
    s: 20,
    fill: "orange",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball14 = {
    x: 240,
    y: 482.5,
    s: 20,
    fill: "green",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
let ball15 = {
    x: 240,
    y: 517.5,
    s: 20,
    fill: "brown",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    }
}
//NOTE: I barely mentally mathed the positions of these balls, assuming that per row, the balls are like half a size horizontally different (if that makes sense) and about 7/8 times the size different vertically. If it works it works.

function setup() {
    createCanvas(500, 700);
}

function draw() {
    background(220);
    //set the table for real
    drawTable();
    //let the balls move and collide
    moveBall(blackBall);
    overlapBall(whiteBall, blackBall);
    drawBall(blackBall);
    moveBall(whiteBall);
    drawBall(whiteBall);
    //Keeping it organized in the draw sections
    drawAllBalls();
}
//let the table appear
function drawTable() {
    push();
    noStroke();
    fill(table.fill);
    rect(table.x, table.y, table.l, table.h);
    pop();

}
//make one function with every other ball in it
function drawAllBalls() {
    drawBall(ball1);
    drawBall(ball2);
    drawBall(ball3);
    drawBall(ball4);
    drawBall(ball5);
    drawBall(ball6);
    drawBall(ball7);
    drawBall(ball9);
    drawBall(ball10);
    drawBall(ball11);
    drawBall(ball12);
    drawBall(ball13);
    drawBall(ball14);
    drawBall(ball15);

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
function moveBall(ball) {

    ball.x += ball.velocity.x
    ball.y += ball.velocity.y
    ball.velocity.x *= ball.acceleration.z
    ball.velocity.y *= ball.acceleration.z
    //keep them restricted to the table (this may have to be changed at some point...)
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
        //swap out the velocities (this works for perfect collisions... not so sure about hitting balls at an angle :/)
        ball1.velocity.x = j
        ball2.velocity.x = k
        ball1.velocity.y = g
        ball2.velocity.y = h
    }
}