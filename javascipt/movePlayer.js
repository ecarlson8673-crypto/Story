// check if mouse moves
document.addEventListener("mousemove", mouseMove);
function mouseMove(event) {
    mouse[0] = event.clientX;
    mouse[1] = event.clientY;
}

// amount the character is moving by
let xAmount = 0;
let yAmount = 0;

// check if character should be moving
let moving = false;

// check if mouse is released after press
document.addEventListener("mouseup", mouseUp);
function mouseUp() {
    // find difference between mouse and player
    xAmount = mouse[0] - playerPosition[0];
    yAmount = mouse[1] - playerPosition[1];

    // find amount to move in x and y durections
    let angle = Math.atan2(yAmount, xAmount);

    xAmount = Math.cos(angle) * 15;
    yAmount = Math.sin(angle) * 15;

    // character is now moving
    moving = true;

    document.getElementById("ex").innerHTML = xAmount + " y: " + yAmount;
}

// move the character if needed
setInterval(movePlayer, 50);
function movePlayer() {
    if (moving == true) {
        playerPosition[0] = playerPosition[0] + xAmount;
        playerPosition[1] = playerPosition[1] + yAmount;

        xAmount = xAmount - gravity[0];
        yAmount = yAmount - gravity[1];

        positionPlayer(playerPosition[0], playerPosition[1]);

        // check if player has hit a wall
        moving = checkHit();
    }
}

// function to change position of player
function positionPlayer(x, y) {
    // make sure varables have actual position of player
    playerPosition[0] = x;
    playerPosition[1] = y;

    let character = document.getElementById("playerOuter");
    let face = document.getElementById(currentFace);

    // update screen of player position
    character.style.left = `${x - 23}px`;
    character.style.top = `${y - 23}px`;
    
    face.style.left = `${x + 11 - 23}px`;
    face.style.top = `${y - 3 - 23}px`;
}

// function to check if character hit a wall
function checkHit() {
    let character = document.getElementById("playerOuter").getBoundingClientRect();
    
    // check if player hit top
    if (playerPosition[1] < offset[1] + (character.height / 2)) {
        positionPlayer(playerPosition[0] - xAmount, offset[1] + (character.height / 2));
        return false;
    }

    // check if player hit bottom
    if (playerPosition[1] > offset[1] + height - (character.height / 2)) {
        positionPlayer(playerPosition[0] - xAmount, offset[1] + height - (character.height / 2));
        return false;
    }

    // check if player hit left
    if (playerPosition[0] < offset[0] + (character.width / 2)) {
        positionPlayer(offset[0] + (character.width / 2), playerPosition[1] - yAmount);
        return false;
    }

    // check if player hit right
    if (playerPosition[0] > offset[0] + width - (character.width / 2)) {
        positionPlayer(offset[0] + width - (character.width / 2), positionPlayer[1] - yAmount);
        document.getElementById("ex").innerHTML = (offset[0] + width - (character.width / 2)) + " " + (positionPlayer[1] - yAmount)
        return false;
    }

    // else still go
    return true;
}