// check if mouse moves
/*document.addEventListener("mousemove", mouseMove);
function mouseMove(event) {
    mouse[0] = event.clientX;
    mouse[1] = event.clientY;
}*/

// amount the character is moving by
let xAmount = 0;
let yAmount = 0;

// check if character should be moving
let moving = false;

// check if mouse is released after press
document.addEventListener("mouseup", mouseUp);
function mouseUp(event) {
    // get the position of the mouse
    mouse[0] = event.clientX;
    mouse[1] = event.clientY;

    // if the character is already moving then do not change the direction
    if (moving == true) {
        return;
    }

    // find difference between mouse and player
    xAmount = mouse[0] - ((window.innerWidth - width) / 2) - playerPosition[0];
    yAmount = mouse[1] - ((window.innerHeight - height) / 2) - playerPosition[1];

    // find amount to move in x and y durections
    let angle = Math.atan2(yAmount, xAmount);

    xAmount = Math.cos(angle) * 12;
    yAmount = Math.sin(angle) * 12;

    // character is now moving
    moving = true;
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

        // check if player has hit an obstacle
        if (moving == true) {
            moving = hitObstacle();
        }

        // check if player has hit spike
        if (moving == true) {
            moving = hitSpike();
        }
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
    if (playerPosition[1] < character.height / 2) {
        positionPlayer(playerPosition[0] - xAmount - gravity[0], character.height / 2);
        return false;
    }

    // check if player hit bottom
    if (playerPosition[1] > height - (character.height / 2)) {
        positionPlayer(playerPosition[0] - xAmount - gravity[0], height - (character.height / 2));
        return false;
    }

    // check if player hit left
    if (playerPosition[0] < character.width / 2) {
        positionPlayer(character.width / 2, playerPosition[1] - yAmount - gravity[1]);
        return false;
    }

    // check if player hit right
    if (playerPosition[0] > width - (character.width / 2)) {
        positionPlayer(width - (character.width / 2), playerPosition[1] - yAmount - gravity[1]);
        return false;
    }

    // else still go
    return true;
}

// function to check if player hit an obstacle
function hitObstacle() {
    let character = document.getElementById("playerOuter").getBoundingClientRect();
    
    for (let i = 0; i < obstacleNumber[room]; i++) {    
        let obstaclePosition = document.getElementById(`obstacle${room}${i}`);
        let obstacle = document.getElementById(`obstacle${room}${i}`).getBoundingClientRect();

        // if character is touching obstacle then check which side else continue to next obstacle
        if (character.top + character.height < obstacle.top || character.top > obstacle.top + obstacle.height || character.left + character.width < obstacle.left || character.left > obstacle.left + obstacle.width) {
            continue;
        }

        // check if player hit corner of obstacle
        let hit = "none";

        // top left hit corner
        if (character.top < obstacle.top && character.left < obstacle.left) {
            document.getElementById("ex").innerHTML = "top left";

            // check if player hit top
            if (character.left + character.width - obstacle.left > character.top + character.height - obstacle.top) {
                hit = "top";
            }
            // check if player hit left
            if (character.left + character.width - obstacle.left < character.top + character.height - obstacle.top) {
                hit = "left";
            }
        }

        // top right hit corner
        if (character.top < obstacle.top && character.left + character.width > obstacle.left + obstacle.width) {
            document.getElementById("ex").innerHTML = "top right";

            // check if player hit top
            if (character.left - (obstacle.left + obstacle.width) > character.top + character.height - obstacle.top) {
                hit = "top";
            }
            // check if player hit right
            if (character.left - (obstacle.left + obstacle.width) < character.top + character.height - obstacle.top) {
                hit = "right";
            }
        }

        // bottom right hit corner
        if (character.top + character.height > obstacle.top + obstacle.height && character.left + character.width > obstacle.left + obstacle.width) {
            document.getElementById("ex").innerHTML = "bottom right";

            // check if player hit bottom
            if (character.left - (obstacle.left + obstacle.width) > character.top - (obstacle.top + obstacle.height)) {
                hit = "bottom";
            }
            // check if player hit right
            if (character.left - (obstacle.left + obstacle.width) < character.top - (obstacle.top + obstacle.height)) {
                hit = "right";
            }
        }

        // bottom left hit corner
        if (character.top + character.width > obstacle.top + obstacle.height && character.left < obstacle.left) {
            document.getElementById("ex").innerHTML = "bottom left";

            // check if player hit bottom
            if (character.left + character.width - obstacle.left > character.top - (obstacle.top + obstacle.height)) {
                hit = "bottom";
            }
            // check if player hit left
            if (character.left + character.width - obstacle.left < character.top - (obstacle.top + obstacle.height)) {
                hit = "left";
            }
        }

        // change position of player if it hit corner
        if (hit == "top") {
            positionPlayer(playerPosition[0] - xAmount - gravity[0], obstaclePosition.offsetTop - (character.height / 2));
            return false;
        }

        if (hit == "right") {
            positionPlayer(obstaclePosition.offsetLeft + obstacle.width + (character.width / 2), playerPosition[1] - yAmount - gravity[1]);
            return false;
        }

        if (hit == "bottom") {
            positionPlayer(playerPosition[0] - xAmount - gravity[0], obstaclePosition.offsetTop + obstacle.height + (character.height / 2));
            return false;
        }

        if (hit == "left") {
            positionPlayer(obstaclePosition.offsetLeft - (character.width / 2), playerPosition[1] - yAmount - gravity[1]);
            return false;
        }

        // check if player hit top
        if (playerPosition[1] < obstaclePosition.offsetTop) {
            positionPlayer(playerPosition[0] - xAmount - gravity[0], obstaclePosition.offsetTop - (character.height / 2));
            return false;
        }

        // check if player hit bottom
        if (playerPosition[1] > obstaclePosition.offsetTop + obstacle.height) {
            positionPlayer(playerPosition[0] - xAmount - gravity[0], obstaclePosition.offsetTop + obstacle.height + (character.height / 2));
            return false;
        }

        // check if player hit left
        if (playerPosition[0] < obstaclePosition.offsetLeft) {
            positionPlayer(obstaclePosition.offsetLeft - (character.width / 2), playerPosition[1] - yAmount - gravity[1]);
            return false;
        }

        // check if player hit right
        if (playerPosition[0] > obstaclePosition.offsetLeft + obstacle.width) {
            positionPlayer(obstaclePosition.offsetLeft + obstacle.width + (character.width / 2), playerPosition[1] - yAmount - gravity[1]);
            return false;
        }

    }

    return true;
}

// function to check if character hit a spike
function hitSpike() {
    let character = document.getElementById("playerOuter").getBoundingClientRect();

    for (let i = 0; i < spikeNumber[room]; i++) {
        
    }

    return true;
}