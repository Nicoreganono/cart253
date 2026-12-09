"use strict"
//let's try to make pool
//make the pool state
let state = "pool";
//make a variable for cue hit
let c = 0;
//make a variable for dialogue to be fluid
let d1 = 0;
let d2 = 0;
//make a variable for jumping
let j = 0;
//make a variable for how many times youve been to hell
let hellCount = 0;
//make the dialogue strings
let firstString = ["So you finally fell.", "Where is this...? What's even happening?", "Hell. And well, it seems they've decided theyre done with you.", "What are you talking about?", "You'll see real soon, trust me.", "Who are you?", "I'll tell you if you make it out alive first."]
let firstStringIndex = 0;
let secondString = ["Welcome back.", "What the hell was that!?", "It's the soul eater.", "Does it really do what it says it does?", "You don't wanna know, I'm sure.", "Again, who are you?", "...", "Well? You said you'd say!", "You... and I too, we... are dead.", "...What?", "If that wasn't obvious to you, I don't know what to say. Ready yourself."]
let secondStringIndex = 0;
let thirdString = ["You sure can move!", "Cut the shit.", "...", "What is this. We're dead, you say?", "Yes.", "That answers BARELY anything!!", "...", "How come the soul eater doesn't go for you?", "Been here long enough.", "So what, you're part of the background? I can SEE you.", "It gets used to its environment with smell.", "...Like a guard dog.", "More like a ravenous beast who can't see.", "That's ridiculous. Why pool?? Who is playing??", "No one can say, it's beyond our grasp.", "That can't be. I've got to find out, there has to be an answer.", "...you'll go mad if you're not careful.", "You're mad for giving up in a place like this.", "I couldn't grasp it. Don't let it grasp you."]
let thirdStringIndex = 0;
let fourthString = ["...So, found anything?", "The sky. It's off. If you can even call that a sky.", "How so?", "It sees me. I don't know how I know but I know.", "...That makes very little sense pal.", "Yeah? How about you? You barely know anything.", "I've been surviving. Not exploring.", "Sounds like you're just a coward to me.", "...", "I'm going back.", "...Good luck kid. You'll find what you seek, I'm sure.", "...Sorry old man. I didn't mean all that.", "No, you're right, you're right.", "...", "I've been afraid of eternal torment. But this is no different.", "...That's right.", "I'll do some searching of my own. We may meet again... or not.", "For your sake, I hope we do."]
let fourthStringIndex = 0;
let fifthString = ["*huff*... *huff*...", "Old man! You okay?", "*huff*... Yeah kid... I'm peachy.", "You sound exhausted... and you look off.", "Pretty mean of ya.", "No seriously, what happened??", "Got chased. By the soul eater.", "I thought it couldn't smell you?", "Well, moving makes you smell apparently.", "What did you do??", "I explored. Gotta say, can't say I liked what I saw", "What did you see...?", "Well, let's say I saw the reason why you're searching for an answer.", "...did you see it happen? Someone getting devoured?", "That's right. But it's beyond a second death...", "...", "You stop existing... entirely.", "What?! How?? How do you know that??", "I was close enough to hear it speak to it's food.", "It...?", "The soul eater. It whispers...", "...", "'Close thine eyes, lost one... you shall forget.'", "...?", "'Forget thy pain. Thy sorrows. Everyone... will do the same.'", "...Eloquent ass beast.", "This is serious kid! That's erasure accross time and space!", "You can't be sure of that.", "I only remember it's words. Not it's victim.", "...shit...", "You've got to find a way out. It grows stronger.", "I will. You better stay put, or you might be next.", "No promises... Here it comes!"]
let fifthStringIndex = 0;
let sixthString = ["I got it... I FUCKING GOT IT.", "You're watching now, aren't you.", "You're the one who has my life in the balance.", "...", "Why.", "Why does some MONSTER like you...", "Get to toy with me?", "In this lonely space, I alone??", "The only one being tormented like this??", "Fuck this. I won't take this.", "You don't get to control me anymore.", "I'll find some other way out...", "Even if it means death."]
let sixthStringIndex = 0;
//make the source of the line of dialogue
let source = {
    x: 500,
    y: 560,
}
//make holes
let hole1 = {
    x: 50,
    y: 50,
    fill: "grey",
}
let hole2 = {
    x: 37.5,
    y: 350,
    fill: "grey",
}
let hole3 = {
    x: 50,
    y: 650,
    fill: "grey",
}
let hole4 = {
    x: 450,
    y: 50,
    fill: "grey",
}
let hole5 = {
    x: 462.5,
    y: 350,
    fill: "grey",
}
let hole6 = {
    x: 450,
    y: 650,
    fill: "grey",
}
let escapeHole = {
    x: 600,
    y: 100,
    fill: "white"
}
//make a table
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
    y: 350,
    s: 20,
    fill: 240,
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        y: 0.12,
        z: 0.98
    },
    id: '0'
}
//make... another "white ball"?
let whiteBall2 = {
    x: 500,
    y: 590,
    s: 20,
    fill: 230,
}
//make the devourer of souls
let soulEater = {
    x: 600,
    y: 500,
    s: 100,
    fill: "#360c06",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.01
    },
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
    },
    id: '8',
}
//make the first set
let ball1 = {
    x: 250,
    y: 465,
    s: 20,
    fill: "yellow",
    //make the position variable
    velocity: {
        x: 0,
        y: 0,
    },
    //make the speed variable
    acceleration: {
        z: 0.98
    },
    //establish an identifiable distinction to the ball
    id: '1',
    //establish a final position for the ball
    fx: 530,
    fy: 50,
}
let ball2 = {
    x: 270,
    y: 500,
    s: 20,
    fill: "skyblue",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    },
    id: '2',
    fx: 550,
    fy: 50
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
    },
    id: '3',
    fx: 570,
    fy: 50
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
    },
    id: '4',
    fx: 590,
    fy: 50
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
    },
    id: '5',
    fx: 610,
    fy: 50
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
    },
    id: '6',
    fx: 630,
    fy: 50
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
    },
    id: '7',
    fx: 650,
    fy: 50
}
//make the second set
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
    },
    id: '9',
    fx: 530,
    fy: 650
}
let ball10 = {
    x: 280,
    y: 517.5,
    s: 20,
    fill: "skyblue",
    velocity: {
        x: 0,
        y: 0,
    },
    acceleration: {
        z: 0.98
    },
    id: '10',
    fx: 550,
    fy: 650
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
    },
    id: '11',
    fx: 570,
    fy: 650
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
    },
    id: '12',
    fx: 590,
    fy: 650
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
    },
    id: '13',
    fx: 610,
    fy: 650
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
    },
    id: '14',
    fx: 630,
    fy: 650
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
    },
    id: '15',
    fx: 650,
    fy: 650
}
let hellFloor = {
    x: -1000,
    y: 600,
    l: 2700,
    h: 300,
    fill: "darkblue"

}
let hellPlat1 = {
    x: 550,
    y: 500,
    l: 100,
    h: 10,
    velocity: {
        x: -1,
    }
}
let hellPlat2 = {
    x: 350,
    y: 500,
    l: 100,
    h: 10,
    fill: 20,
    velocity: {
        x: -1,
    }
}
let hellPlat3 = {
    x: 150,
    y: 500,
    l: 100,
    h: 10,
    fill: 20,
    velocity: {
        x: -1,
    }
}
let hellPlat4 = {
    x: 550,
    y: 400,
    l: 100,
    h: 10,
    velocity: {
        x: 1,
    }
}
let hellPlat5 = {
    x: 350,
    y: 400,
    l: 100,
    h: 10,
    fill: 20,
    velocity: {
        x: 1,
    }
}
let hellPlat6 = {
    x: 150,
    y: 400,
    l: 100,
    h: 10,
    fill: 20,
    velocity: {
        x: 1,
    }
}
let hellPlat7 = {
    x: 550,
    y: 300,
    l: 100,
    h: 10,
    velocity: {
        x: -1,
    }
}
let hellPlat8 = {
    x: 350,
    y: 300,
    l: 100,
    h: 10,
    fill: 20,
    velocity: {
        x: -1,
    }
}
let hellPlat9 = {
    x: 150,
    y: 300,
    l: 100,
    h: 10,
    fill: 20,
    velocity: {
        x: -1,
    }
}
let hellPlat10 = {
    x: 550,
    y: 200,
    l: 100,
    h: 10,
    velocity: {
        x: 1,
    }
}
let hellPlat11 = {
    x: 350,
    y: 200,
    l: 100,
    h: 10,
    fill: 20,
    velocity: {
        x: 1,
    }
}
let hellPlat12 = {
    x: 150,
    y: 200,
    l: 100,
    h: 10,
    fill: 20,
    velocity: {
        x: 1,
    }
}
function setup() {
    createCanvas(700, 700);
}
function draw() {
    if (state === "pool") {
        pool();
    }
    else if (state === "hell") {
        hell();
    }
    else if (state === "gameOver") {
        gameOver();
    }
    else if (state === "win") {
        win();
    }
}
//make a win screen
function win() {
    background("#9ac6d5");

    push();
    textAlign(CENTER);
    fill("#000000");
    textSize(48);
    text("Congratulations! You've won.", width / 2, height / 2)
    textSize(16);
    text("...you can refresh if you want to try again", width / 2, (height / 2) + 50)
    pop();
}
//make a game over screen
function gameOver() {
    background("#610000");

    push();
    textAlign(CENTER);
    fill("#ffffff");
    textSize(48);
    text("Torment awaits you for eternity.", width / 2, height / 2)
    textSize(16);
    text("...unless you press 'r' to try again.", width / 2, (height / 2) + 50)
    pop();

    //add an option to restart easily
    if (keyIsPressed === true) {
        if (key === 'r') {
            state = "hell";
            soulEater.x = 700;
            soulEater.y = 500;
            whiteBall.x = 200;
            whiteBall.y = 590;
        }
    }
}
//make the hell escape a game section
function hell() {
    background(130, 140, 133)
    if (hellCount === 0) {
        drawEscapeHole();
        appearInHell(whiteBall);
        appearInHell(whiteBall2);
        dialogue1();
        drawHellFloor();
    }
    if (hellCount === 1) {
        drawEscapeHole();
        appearInHell(whiteBall);
        appearInHell(whiteBall2);
        dialogue2();
        drawHellFloor();
    }
    if (hellCount === 2) {
        drawEscapeHole();
        appearInHell(whiteBall);
        appearInHell(whiteBall2);
        dialogue3();
        drawHellFloor();
    }
    if (hellCount === 3) {
        drawEscapeHole();
        appearInHell(whiteBall);
        appearInHell(whiteBall2);
        dialogue4();
        drawHellFloor();
    }
    if (hellCount === 4) {
        drawEscapeHole();
        appearInHell(whiteBall);
        appearInHell(whiteBall2);
        dialogue5();
        drawHellFloor();
    }
    if (hellCount === 5) {
        whiteBall.x = width / 2
        whiteBall.y = height / 2
        appearInHell(whiteBall);
        dialogue6();
    }


}
//make the pool game section
function pool() {
    background(220);
    addAllScores();
    scoreBlack();
    overlapAllHoles();
    overlapAllBalls();
    moveAllBalls();
    cueHit();
    drawBorder();
    drawTable();
    drawAllHoles();
    drawAllBalls();
    goToHell();


}
//allow the table to appear
function drawTable() {
    push();
    noStroke();
    fill(table.fill);
    rect(table.x, table.y, table.l, table.h);
    pop();

}
//make the floor of hell
function drawHellFloor() {
    push();
    noStroke();
    fill(hellFloor.fill);
    rect(hellFloor.x, hellFloor.y, hellFloor.l, hellFloor.h);
    pop();
}
function drawHellPlat(hellPlat) {
    hellPlat.x += hellPlat.velocity.x
    if (hellPlat.x > width) {
        hellPlat.x = -100
    }
    if (hellPlat.x + 100 < 0) {
        hellPlat.x = width
    }
    push();
    noStroke();
    fill(hellPlat.fill);
    rect(hellPlat.x, hellPlat.y, hellPlat.l, hellPlat.h);
    pop();

}
//give it a nice border
function drawBorder() {
    push();
    noStroke();
    fill(190, 180, 100);
    rect(table.x - 40, table.y - 40, table.l + 80, table.h + 80, 30);
    pop();
}
//allow the hole to appear
function drawHole(hole) {
    push();
    noStroke();
    fill(hole.fill)
    ellipse(hole.x, hole.y, 50)
    pop();
    push();
    noStroke();
    fill(50)
    ellipse(hole.x, hole.y, 30)
    pop();
}
//allow the escape to appear
function drawEscapeHole() {
    push();
    noStroke();
    fill(escapeHole.fill)
    ellipse(escapeHole.x, escapeHole.y, 50)
    pop();
    push();
    noStroke();
    fill(200)
    ellipse(escapeHole.x, escapeHole.y, 30)
    pop();
}
//allow the ball to appear
function drawBall(ball) {
    push();
    strokeWeight(2);
    fill(ball.fill);
    ellipse(ball.x, ball.y, ball.s);
    fill("black")
    textAlign(CENTER);
    //I accidentally fixed this. For some reason "ball.id" couldn't be recognized as a proper text variable. Brackets apparently mean the code won't FUCK with me (sorry this made me kinda mad).
    text([ball.id], ball.x, ball.y + 5);
    pop();
}
//allow the hell ball to appear
function appearInHell(ball) {
    push();
    strokeWeight(2);
    fill(ball.fill);
    ellipse(ball.x, ball.y, ball.s);
    pop();
}
//allow the soul eater to appear
function drawSoulEater() {
    push();
    noStroke();
    fill(soulEater.fill);
    ellipse(soulEater.x, soulEater.y, soulEater.s);
    pop();
}
//allow dialogue to happen and to also trigger the platform sequence
function dialogue1() {
    let currentLine = firstString[firstStringIndex]

    if (mouseIsPressed && d1 < 1 && source.x === whiteBall2.x) {
        firstStringIndex += 1;
        d1 += 100
        source.x = whiteBall.x
        source.y = whiteBall.y - 30
    }
    if (mouseIsPressed && d1 < 1 && source.x === whiteBall.x) {
        firstStringIndex += 1;
        d1 += 100
        source.x = whiteBall2.x
        source.y = whiteBall2.y - 30
    }
    //this is so it doesnt flip back and forth the whole time while the mouse is down
    if (mouseIsPressed === false) {
        d1 = 0
    }


    if (firstString.length > firstStringIndex) {
        push();
        textSize(12);
        textAlign(CENTER, CENTER);
        text(currentLine, source.x, source.y);
        pop();
    }
    //this is where it starts the sequence
    if (firstString.length < firstStringIndex) {
        goBack();
        overlapEscapeHole();
        overlapSoul()
        moveInHell();
        soulHover();
        standAllPlats();
        drawSoulEater();
        drawAllHellPlats();
    }
}
function dialogue2() {
    let currentLine = secondString[secondStringIndex]

    if (mouseIsPressed && d1 < 1 && source.x === whiteBall2.x) {
        secondStringIndex += 1;
        d1 += 100
        source.x = whiteBall.x
        source.y = whiteBall.y - 30
    }
    if (mouseIsPressed && d1 < 1 && source.x === whiteBall.x) {
        secondStringIndex += 1;
        d1 += 100
        source.x = whiteBall2.x
        source.y = whiteBall2.y - 30
    }
    //this is so it doesnt flip back and forth the whole time while the mouse is down
    if (mouseIsPressed === false) {
        d1 = 0
    }


    if (secondString.length > secondStringIndex) {
        push();
        textSize(12);
        textAlign(CENTER, CENTER);
        text(currentLine, source.x, source.y);
        pop();
    }
    //this is where it starts the sequence
    if (secondString.length < secondStringIndex) {
        goBack();
        overlapEscapeHole();
        overlapSoul()
        moveInHell();
        soulHover();
        standAllPlats();
        drawSoulEater();
        drawAllHellPlats();

    }
}
function dialogue3() {
    let currentLine = thirdString[thirdStringIndex]

    if (mouseIsPressed && d1 < 1 && source.x === whiteBall2.x) {
        thirdStringIndex += 1;
        d1 += 100
        source.x = whiteBall.x
        source.y = whiteBall.y - 30
    }
    if (mouseIsPressed && d1 < 1 && source.x === whiteBall.x) {
        thirdStringIndex += 1;
        d1 += 100
        source.x = whiteBall2.x
        source.y = whiteBall2.y - 30
    }
    //this is so it doesnt flip back and forth the whole time while the mouse is down
    if (mouseIsPressed === false) {
        d1 = 0
    }


    if (thirdString.length > thirdStringIndex) {
        push();
        textSize(12);
        textAlign(CENTER, CENTER);
        text(currentLine, source.x, source.y);
        pop();
    }
    //this is where it starts the sequence
    if (thirdString.length < thirdStringIndex) {
        goBack();
        overlapEscapeHole();
        overlapSoul()
        moveInHell();
        soulHover();
        standAllPlats();
        drawSoulEater();
        drawAllHellPlats();

    }
}
function dialogue4() {
    let currentLine = fourthString[fourthStringIndex]

    if (mouseIsPressed && d1 < 1 && source.x === whiteBall2.x) {
        fourthStringIndex += 1;
        d1 += 100
        source.x = whiteBall.x
        source.y = whiteBall.y - 30
    }
    if (mouseIsPressed && d1 < 1 && source.x === whiteBall.x) {
        fourthStringIndex += 1;
        d1 += 100
        source.x = whiteBall2.x
        source.y = whiteBall2.y - 30
    }
    //this is so it doesnt flip back and forth the whole time while the mouse is down
    if (mouseIsPressed === false) {
        d1 = 0
    }


    if (fourthString.length > fourthStringIndex) {
        push();
        textSize(12);
        textAlign(CENTER, CENTER);
        text(currentLine, source.x, source.y);
        pop();
    }
    //this is where it starts the sequence
    if (fourthString.length < fourthStringIndex) {
        goBack();
        overlapEscapeHole();
        overlapSoul()
        moveInHell();
        soulHover();
        standAllPlats();
        drawSoulEater();
        drawAllHellPlats();

    }
}
function dialogue5() {
    let currentLine = fifthString[fifthStringIndex]

    if (mouseIsPressed && d1 < 1 && source.x === whiteBall2.x) {
        fifthStringIndex += 1;
        d1 += 100
        source.x = whiteBall.x
        source.y = whiteBall.y - 30
    }
    if (mouseIsPressed && d1 < 1 && source.x === whiteBall.x) {
        fifthStringIndex += 1;
        d1 += 100
        source.x = whiteBall2.x
        source.y = whiteBall2.y - 30
    }
    //this is so it doesnt flip back and forth the whole time while the mouse is down
    if (mouseIsPressed === false) {
        d1 = 0
    }


    if (fifthString.length > fifthStringIndex) {
        push();
        textSize(12);
        textAlign(CENTER, CENTER);
        text(currentLine, source.x, source.y);
        pop();
    }
    //this is where it starts the sequence
    if (fifthString.length < fifthStringIndex) {
        goBack();
        overlapEscapeHole();
        overlapSoul()
        moveInHell();
        soulHover();
        standAllPlats();
        drawSoulEater();
        drawAllHellPlats();

    }
}
function dialogue6() {
    source.x = whiteBall.x
    source.y = whiteBall.y
    let currentLine = sixthString[sixthStringIndex]

    if (mouseIsPressed && d1 < 1) {
        sixthStringIndex += 1;
        d1 += 100
    }

    //this is so it doesnt flip back and forth the whole time while the mouse is down
    if (mouseIsPressed === false) {
        d1 = 0
    }


    if (sixthString.length > sixthStringIndex) {
        push();
        textSize(12);
        textAlign(CENTER, CENTER);
        text(currentLine, source.x, source.y - 30);
        pop();
    }
    //this is where it starts the sequence
    if (sixthString.length < sixthStringIndex) {
        whiteBall.s += 2;
        whiteBall.fill = 254;
    }
}
//allow the black ball to have brighter text
function blackText() {
    push();
    fill("white");
    textAlign(CENTER);
    text(8, blackBall.x, blackBall.y + 5);
    pop();
}
//make a visible cue (I might scrap this, it's surprisingly complicated)
function drawCue() {
    push();
    let x = map(mouseX, 0, 500, -250, 750);
    let y = map(mouseY, 0, 700, -350, 1050);
    let x1 = map(whiteBall.x, 0, 500, 250, 750);
    let y1 = map(whiteBall.y, 0, 700, 350, 1050);
    rotate(x / 1000);
    line(mouseX, mouseY, mouseX - 200, mouseY - 200);

    pop();
}

//allow the balls to move
function moveBall(ball) {
    ball.x += ball.velocity.x
    ball.y += ball.velocity.y
    ball.velocity.x *= ball.acceleration.z
    ball.velocity.y *= ball.acceleration.z

    if (ball.x - 10 <= table.x && ball.y < 343.75 && ball.y > 75) {
        ball.x = table.x + 10
        ball.velocity.x *= -1
    }
    if (ball.x - 10 <= table.x && ball.y < 625 && ball.y > 356.25) {
        ball.x = table.x + 10
        ball.velocity.x *= -1
    }

    if (ball.x + 10 >= table.x + 400 && ball.y < 343.75 && ball.y > 75) {
        ball.x = table.x + 390
        ball.velocity.x *= -1
    }
    if (ball.x + 10 >= table.x + 400 && ball.y < 625 && ball.y > 356.25) {
        ball.x = table.x + 390
        ball.velocity.x *= -1
    }
    if (ball.y - 10 <= table.y && ball.x > 75 && ball.x < 425) {
        ball.y = table.y + 10
        ball.velocity.y *= -1
    }
    if (ball.y + 10 >= table.y + 600 && ball.x > 75 && ball.x < 425) {
        ball.y = table.y + 590
        ball.velocity.y *= -1
    }
}
//Make controls for the player in hell
function moveInHell() {
    whiteBall.y += whiteBall.velocity.y;
    whiteBall.velocity.y += whiteBall.acceleration.y;
    if (keyIsDown(LEFT_ARROW)) {
        whiteBall.velocity.x = 5
        whiteBall.x -= whiteBall.velocity.x;
    }
    if (keyIsDown(RIGHT_ARROW)) {
        whiteBall.velocity.x = 5
        whiteBall.x += whiteBall.velocity.x;
    }
    //allow it to jump once after touching a platform
    if (keyIsDown(UP_ARROW) && j < 1) {
        whiteBall.velocity.y = -5
        //this part is to make sure its not stuck on platforms
        whiteBall.y -= 15
        //and this part to make sure it knows it already jumped
        j += 1
    }
    if (whiteBall.y + 10 >= hellFloor.y) {
        whiteBall.velocity.y = 0
        whiteBall.y = hellFloor.y - 10
        j = 0
    }
}
//Make a function for the soul eater to move
function soulHover() {
    soulEater.x += soulEater.velocity.x
    soulEater.y += soulEater.velocity.y
    soulEater.velocity.x = (whiteBall.x - soulEater.x) * soulEater.acceleration.z
    soulEater.velocity.y = (whiteBall.y - soulEater.y) * soulEater.acceleration.z
}
//establish a collision function for the hell platforms
function platStand(hellPlat) {
    if (whiteBall.x > hellPlat.x && whiteBall.x < hellPlat.x + hellPlat.l && whiteBall.y < hellPlat.y + 10 && whiteBall.y > hellPlat.y - 10) {
        //make the soul stick to the platform
        whiteBall.y = hellPlat.y
        //make it not move vertically anymore
        whiteBall.acceleration.y = 0
        whiteBall.velocity.y = 0
        //reset its jump count
        j = 0
    }
    else {
        //reset it's gravity
        whiteBall.acceleration.y = 0.12

    }
}
//Make the cue function with the white ball
function cueHit() {
    //only one hit is possible, that's why "c" exists
    if (mouseButton.left && c === 0) {
        whiteBall.velocity.x = (whiteBall.x - mouseX) * 0.1
        whiteBall.velocity.y = (whiteBall.y - mouseY) * 0.1
        c += 1
    }
    //temporary reset measure
    if (whiteBall.velocity.x < 0.01 && whiteBall.velocity.y < 0.01) {
        c = 0
    }
}
//Make a basic physics equation (even though this probably isn't the formula, it works)
function overlapBall(balla, ballb) {
    let d = dist(balla.x, balla.y, ballb.x, ballb.y)
    let overlap = (d < balla.s / 2 + ballb.s / 2);
    if (overlap) {
        //establish the initial velocities to make them into constants
        const k = balla.velocity.x
        const j = ballb.velocity.x
        const h = balla.velocity.y
        const g = ballb.velocity.y
        //swap out the velocities (this works for perfect collisions... not so sure about hitting balls at an angle :/)
        balla.velocity.x = j
        ballb.velocity.x = k
        balla.velocity.y = g
        ballb.velocity.y = h
    }
}
//Make the soul eater able to eat the soul
function overlapSoul() {
    let d = dist(whiteBall.x, whiteBall.y, soulEater.x, soulEater.y)
    let overlap = (d < whiteBall.s / 2 + soulEater.s / 2);
    if (overlap) {
        state = "gameOver"
    }
}
//make a function that makes the balls be sucked into the holes
function overlapHole(hole, ball) {
    let d = dist(hole.x, hole.y, ball.x, ball.y)
    let overlap = (d < 25 / 2 + ball.s / 2);
    if (overlap) {
        ball.s *= 0.9
        ball.velocity.y = (hole.y - ball.y) * 0.1
        ball.velocity.x = (hole.x - ball.x) * 0.1
    }
}
//make a function that makes the escape hole escapable
function overlapEscapeHole() {
    let d = dist(escapeHole.x, escapeHole.y, whiteBall.x, whiteBall.y)
    let overlap = (d < 25 / 2 + whiteBall.s / 2);
    if (overlap) {
        whiteBall.s *= 0.8
        whiteBall.velocity.y = (escapeHole.y - whiteBall.y) * 0.1
        whiteBall.velocity.x = (escapeHole.x - whiteBall.x) * 0.1
        whiteBall.acceleration.y = 0
    }
}
//make a function for when the balls get sucked into the hole they get tallied to the rightr
function addScore(ball) {
    if (ball.s < 0.05) {
        ball.s = 20;
        ball.x = ball.fx;
        ball.y = ball.fy;
    };
}
//make a function to determine what happens with the black ball depending on what's been scored
function scoreBlack() {
    //scores
    if (ball1.x + ball2.x + ball3.x + ball4.x + ball5.x + ball6.x + ball7.x > 4000 && blackBall.s < 0.05) {
        blackBall.x = 600;
        blackBall.y = 350;
        blackBall.s = 20;
        state = "win"
    }
    //resets
    else if (ball1.x + ball2.x + ball3.x + ball4.x + ball5.x + ball6.x + ball7.x < 4000 && blackBall.s < 0.05) {
        blackBall.x = 250;
        blackBall.y = 200;
        blackBall.s = 20;

    }
    //scores
    if (ball9.x + ball10.x + ball11.x + ball12.x + ball13.x + ball14.x + ball15.x < 4000 && blackBall.s < 0.05) {
        blackBall.x = 600;
        blackBall.y = 350;
        blackBall.s = 20;
        state = "win"
    }
    //resets
    else if (ball9.x + ball10.x + ball11.x + ball12.x + ball13.x + ball14.x + ball15.x < 4000 && blackBall.s < 0.05) {
        blackBall.x = 250;
        blackBall.y = 200;
        blackBall.s = 20;

    }
}
//self explanatory (when the white ball falls, it gets sent to hell)
function goToHell() {
    if (whiteBall.s < 0.05) {
        whiteBall.s = 20;
        whiteBall.x = 200;
        whiteBall.y = 590;
        state = "hell"
    };
}
//self explanatory (when the white ball escapes, it gets sent back)
function goBack() {
    if (whiteBall.s < 0.05) {
        whiteBall.s = 20;
        whiteBall.x = 250;
        whiteBall.y = 200;
        //making changes
        hellCount += 1;
        soulEater.s += 10;
        soulEater.acceleration.z += 0.003;
        //reset for source of dialogue
        source.x = 500;
        source.y = 560;
        state = "pool"
    };
}

function addAllScores() {
    addScore(ball1);
    addScore(ball2);
    addScore(ball3);
    addScore(ball4);
    addScore(ball5);
    addScore(ball6);
    addScore(ball7);
    addScore(ball9);
    addScore(ball10);
    addScore(ball11);
    addScore(ball12);
    addScore(ball13);
    addScore(ball14);
    addScore(ball15);
}
//allow all the holes to appear at once
function drawAllHoles() {
    drawHole(hole1);
    drawHole(hole2);
    drawHole(hole3);
    drawHole(hole4);
    drawHole(hole5);
    drawHole(hole6);
}
//make all the balls into one function for appearing
function drawAllBalls() {
    drawBall(whiteBall);
    drawBall(ball1);
    drawBall(ball2);
    drawBall(ball3);
    drawBall(ball4);
    drawBall(ball5);
    drawBall(ball6);
    drawBall(ball7);
    drawBall(blackBall);
    blackText();
    drawBall(ball9);
    drawBall(ball10);
    drawBall(ball11);
    drawBall(ball12);
    drawBall(ball13);
    drawBall(ball14);
    drawBall(ball15);
}
//make a function for all the plats to appear
function drawAllHellPlats() {
    drawHellPlat(hellPlat1);
    drawHellPlat(hellPlat2);
    drawHellPlat(hellPlat3);
    drawHellPlat(hellPlat4);
    drawHellPlat(hellPlat5);
    drawHellPlat(hellPlat6);
    drawHellPlat(hellPlat7);
    drawHellPlat(hellPlat8);
    drawHellPlat(hellPlat9);
    drawHellPlat(hellPlat10);
    drawHellPlat(hellPlat11);
    drawHellPlat(hellPlat12);
}
//make all the balls into one function for moving
function moveAllBalls() {
    moveBall(whiteBall);
    moveBall(ball1);
    moveBall(ball2);
    moveBall(ball3);
    moveBall(ball4);
    moveBall(ball5);
    moveBall(ball6);
    moveBall(ball7);
    moveBall(blackBall);
    moveBall(ball9);
    moveBall(ball10);
    moveBall(ball11);
    moveBall(ball12);
    moveBall(ball13);
    moveBall(ball14);
    moveBall(ball15);
}
//make all the standing platforms into one function for collisions
function standAllPlats() {
    platStand(hellPlat1);
    platStand(hellPlat2);
    platStand(hellPlat3);
    platStand(hellPlat4);
    platStand(hellPlat5);
    platStand(hellPlat6);
    platStand(hellPlat7);
    platStand(hellPlat8);
    platStand(hellPlat9);
    platStand(hellPlat10);
    platStand(hellPlat11);
    platStand(hellPlat12);
}
//make all the balls into one function for overlapping (its a long one)
function overlapAllBalls() {
    overlapBall(whiteBall, ball1);
    overlapBall(whiteBall, ball2);
    overlapBall(whiteBall, ball3);
    overlapBall(whiteBall, ball4);
    overlapBall(whiteBall, ball5);
    overlapBall(whiteBall, ball6);
    overlapBall(whiteBall, ball7);
    overlapBall(whiteBall, blackBall);
    overlapBall(whiteBall, ball9);
    overlapBall(whiteBall, ball10);
    overlapBall(whiteBall, ball11);
    overlapBall(whiteBall, ball12);
    overlapBall(whiteBall, ball13);
    overlapBall(whiteBall, ball14);
    overlapBall(whiteBall, ball15);
    overlapBall(ball1, ball2);
    overlapBall(ball1, ball3);
    overlapBall(ball1, ball4);
    overlapBall(ball1, ball5);
    overlapBall(ball1, ball6);
    overlapBall(ball1, ball7);
    overlapBall(ball1, blackBall);
    overlapBall(ball1, ball9);
    overlapBall(ball1, ball10);
    overlapBall(ball1, ball11);
    overlapBall(ball1, ball12);
    overlapBall(ball1, ball13);
    overlapBall(ball1, ball14);
    overlapBall(ball1, ball15);
    overlapBall(ball2, ball3);
    overlapBall(ball2, ball4);
    overlapBall(ball2, ball5);
    overlapBall(ball2, ball6);
    overlapBall(ball2, ball7);
    overlapBall(ball2, blackBall);
    overlapBall(ball2, ball9);
    overlapBall(ball2, ball10);
    overlapBall(ball2, ball11);
    overlapBall(ball2, ball12);
    overlapBall(ball2, ball13);
    overlapBall(ball2, ball14);
    overlapBall(ball2, ball15);
    overlapBall(ball3, ball4);
    overlapBall(ball3, ball5);
    overlapBall(ball3, ball6);
    overlapBall(ball3, ball7);
    overlapBall(ball3, blackBall);
    overlapBall(ball3, ball9);
    overlapBall(ball3, ball10);
    overlapBall(ball3, ball11);
    overlapBall(ball3, ball12);
    overlapBall(ball3, ball13);
    overlapBall(ball3, ball14);
    overlapBall(ball3, ball15);
    overlapBall(ball4, ball5);
    overlapBall(ball4, ball6);
    overlapBall(ball4, ball7);
    overlapBall(ball4, blackBall);
    overlapBall(ball4, ball9);
    overlapBall(ball4, ball10);
    overlapBall(ball4, ball11);
    overlapBall(ball4, ball12);
    overlapBall(ball4, ball13);
    overlapBall(ball4, ball14);
    overlapBall(ball4, ball15);
    overlapBall(ball5, ball6);
    overlapBall(ball5, ball7);
    overlapBall(ball5, blackBall);
    overlapBall(ball5, ball9);
    overlapBall(ball5, ball10);
    overlapBall(ball5, ball11);
    overlapBall(ball5, ball12);
    overlapBall(ball5, ball13);
    overlapBall(ball5, ball14);
    overlapBall(ball5, ball15);
    overlapBall(ball6, ball7);
    overlapBall(ball6, blackBall);
    overlapBall(ball6, ball9);
    overlapBall(ball6, ball10);
    overlapBall(ball6, ball11);
    overlapBall(ball6, ball12);
    overlapBall(ball6, ball13);
    overlapBall(ball6, ball14);
    overlapBall(ball6, ball15);
    overlapBall(ball7, blackBall);
    overlapBall(ball7, ball9);
    overlapBall(ball7, ball10);
    overlapBall(ball7, ball11);
    overlapBall(ball7, ball12);
    overlapBall(ball7, ball13);
    overlapBall(ball7, ball14);
    overlapBall(ball7, ball15);
    overlapBall(blackBall, ball1);
    overlapBall(blackBall, ball9);
    overlapBall(blackBall, ball10);
    overlapBall(blackBall, ball11);
    overlapBall(blackBall, ball12);
    overlapBall(blackBall, ball13);
    overlapBall(blackBall, ball14);
    overlapBall(blackBall, ball15);
    overlapBall(ball9, ball10);
    overlapBall(ball9, ball11);
    overlapBall(ball9, ball12);
    overlapBall(ball9, ball13);
    overlapBall(ball9, ball14);
    overlapBall(ball9, ball15);
    overlapBall(ball10, ball11);
    overlapBall(ball10, ball12);
    overlapBall(ball10, ball13);
    overlapBall(ball10, ball14);
    overlapBall(ball10, ball15);
    overlapBall(ball11, ball12);
    overlapBall(ball11, ball13);
    overlapBall(ball11, ball14);
    overlapBall(ball11, ball15);
    overlapBall(ball12, ball13);
    overlapBall(ball12, ball14);
    overlapBall(ball12, ball15);
    overlapBall(ball13, ball14);
    overlapBall(ball13, ball15);
    overlapBall(ball14, ball15);
}
//make all the holes and balls into one function for overlapping (this one is quite long too.)

function overlapAllHoles() {
    overlapHole(hole1, whiteBall);
    overlapHole(hole1, ball1);
    overlapHole(hole1, ball2);
    overlapHole(hole1, ball3);
    overlapHole(hole1, ball4);
    overlapHole(hole1, ball5);
    overlapHole(hole1, ball6);
    overlapHole(hole1, ball7);
    overlapHole(hole1, blackBall);
    overlapHole(hole1, ball9);
    overlapHole(hole1, ball10);
    overlapHole(hole1, ball11);
    overlapHole(hole1, ball12);
    overlapHole(hole1, ball13);
    overlapHole(hole1, ball14);
    overlapHole(hole1, ball15);
    overlapHole(hole2, whiteBall);
    overlapHole(hole2, ball1);
    overlapHole(hole2, ball2);
    overlapHole(hole2, ball3);
    overlapHole(hole2, ball4);
    overlapHole(hole2, ball5);
    overlapHole(hole2, ball6);
    overlapHole(hole2, ball7);
    overlapHole(hole2, blackBall);
    overlapHole(hole2, ball9);
    overlapHole(hole2, ball10);
    overlapHole(hole2, ball11);
    overlapHole(hole2, ball12);
    overlapHole(hole2, ball13);
    overlapHole(hole2, ball14);
    overlapHole(hole2, ball15);
    overlapHole(hole3, whiteBall);
    overlapHole(hole3, ball1);
    overlapHole(hole3, ball2);
    overlapHole(hole3, ball3);
    overlapHole(hole3, ball4);
    overlapHole(hole3, ball5);
    overlapHole(hole3, ball6);
    overlapHole(hole3, ball7);
    overlapHole(hole3, blackBall);
    overlapHole(hole3, ball9);
    overlapHole(hole3, ball10);
    overlapHole(hole3, ball11);
    overlapHole(hole3, ball12);
    overlapHole(hole3, ball13);
    overlapHole(hole3, ball14);
    overlapHole(hole3, ball15);
    overlapHole(hole4, whiteBall);
    overlapHole(hole4, ball1);
    overlapHole(hole4, ball2);
    overlapHole(hole4, ball3);
    overlapHole(hole4, ball4);
    overlapHole(hole4, ball5);
    overlapHole(hole4, ball6);
    overlapHole(hole4, ball7);
    overlapHole(hole4, blackBall);
    overlapHole(hole4, ball9);
    overlapHole(hole4, ball10);
    overlapHole(hole4, ball11);
    overlapHole(hole4, ball12);
    overlapHole(hole4, ball13);
    overlapHole(hole4, ball14);
    overlapHole(hole4, ball15);
    overlapHole(hole5, whiteBall);
    overlapHole(hole5, ball1);
    overlapHole(hole5, ball2);
    overlapHole(hole5, ball3);
    overlapHole(hole5, ball4);
    overlapHole(hole5, ball5);
    overlapHole(hole5, ball6);
    overlapHole(hole5, ball7);
    overlapHole(hole5, blackBall);
    overlapHole(hole5, ball9);
    overlapHole(hole5, ball10);
    overlapHole(hole5, ball11);
    overlapHole(hole5, ball12);
    overlapHole(hole5, ball13);
    overlapHole(hole5, ball14);
    overlapHole(hole5, ball15);
    overlapHole(hole6, whiteBall);
    overlapHole(hole6, ball1);
    overlapHole(hole6, ball2);
    overlapHole(hole6, ball3);
    overlapHole(hole6, ball4);
    overlapHole(hole6, ball5);
    overlapHole(hole6, ball6);
    overlapHole(hole6, ball7);
    overlapHole(hole6, blackBall);
    overlapHole(hole6, ball9);
    overlapHole(hole6, ball10);
    overlapHole(hole6, ball11);
    overlapHole(hole6, ball12);
    overlapHole(hole6, ball13);
    overlapHole(hole6, ball14);
    overlapHole(hole6, ball15);
}