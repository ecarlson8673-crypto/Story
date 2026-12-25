{
    // center game area
    let screenX = window.innerWidth;
    let screenY = window.innerHeight;

    document.getElementById("gameArea").style.left = `${(screenX - width) / 2}px`;
    document.getElementById("gameArea").style.top = `${(screenY - height) / 2}px`;

    // start character
    let character = document.getElementById("playerOuter");
    character.style.display = "";
    let characterHeight = character.getBoundingClientRect().height;
    character.style.left = `${0}px`;
    character.style.top = `${height - characterHeight}px`;

    playerPosition[0] = 23;
    playerPosition[1] = height - characterHeight + 23;

    let face = document.getElementById(currentFace);
    let faceLeft = 11;
    let faceTop = (height - characterHeight) - 3;
    face.style.display = "";
    face.style.left = `${faceLeft}px`;
    face.style.top = `${faceTop}px`;

    // add spikes to spike containers
    // room 0
    for (let i = 0; i < thinSpikeNumber.length; i++) {
        for (let j = 0; j < thinSpikeNumber[i]; j++) {

        }
    }
    for (let i = 0; i < wideSpikeNumber.length; i++) {
        for (let j = 0; j < wideSpikeNumber[i]; j++) {

        }
    }
}