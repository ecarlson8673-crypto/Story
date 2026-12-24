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
    let characterWidth = character.getBoundingClientRect().width;
    character.style.left = `${0}px`;
    character.style.top = `${height - characterHeight}px`;

    playerPosition[0] = 23;
    playerPosition[1] = height - characterHeight + 23;

    let face = document.getElementById(currentFace);
    let faceLeft = character.getBoundingClientRect().left + 11 + ((screenX - width) / 2);
    let faceTop = character.getBoundingClientRect().top - 3 + ((screenY - height) / 2);
    face.style.display = "";
    face.style.left = `${faceLeft}px`;
    face.style.top = `${faceTop}px`;
}