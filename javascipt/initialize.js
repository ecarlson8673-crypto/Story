{
    // center game area
    let screenX = window.innerWidth;
    let screenY = window.innerHeight;

    offset[0] = (screenX - width) / 2;
    offset[1] = (screenY - height) / 2;

    document.getElementById("gameArea").style.left = `${offset[0]}px`;
    document.getElementById("gameArea").style.top = `${offset[1]}px`;

    // start character
    let character = document.getElementById("playerOuter");
    character.style.display = "";
    let characterHeight = character.getBoundingClientRect().height;
    let characterWidth = character.getBoundingClientRect().width;
    character.style.left = `${offset[0]}px`;
    character.style.top = `${offset[1] + height - characterHeight}px`;

    playerPosition[0] = offset[0] + 23;
    playerPosition[1] = offset[1] + height - characterHeight + 23;

    let face = document.getElementById(currentFace);
    let faceLeft = character.getBoundingClientRect().left + 11;
    let faceTop = character.getBoundingClientRect().top - 3;
    face.style.display = "";
    face.style.left = `${faceLeft}px`;
    face.style.top = `${faceTop}px`;
}