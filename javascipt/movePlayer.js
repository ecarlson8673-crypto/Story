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

    xAmount = Math.cos(angle) * 10;
    yAmount = Math.sin(angle) * 10;

    // character is now moving
    moving = true;

    document.getElementById("ex").innerHTML = "Angle: " + angle + " X: " + xAmount + " Y: " + yAmount;
}

// move the character if needed
setInterval(movePlayer, 500); // 100
function movePlayer() {
    if (moving == true) {
        playerPosition[0] = playerPosition[0] + xAmount;
        playerPosition[1] = playerPosition[1] + yAmount;

        xAmount = xAmount - gravity[0];
        yAmount = yAmount - gravity[1];

        positionPlayer(playerPosition[0], playerPosition[1]);
    }
}

// function to change position of player
function positionPlayer(x, y) {
    let character = document.getElementById("playerOuter");
    let face = document.getElementById(currentFace);

    // update screen of player position
    character.style.left = `${x - 23}px`;
    character.style.top = `${y - 23}px`;
    
    face.style.left = `${x + 11 - 23}px`;
    face.style.top = `${y - 3 - 23}px`;
}