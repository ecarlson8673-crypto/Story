{
    // center game area
    let screenX = window.innerWidth;
    let screenY = window.innerHeight;

    offset[0] = (screenX - 800) / 2;
    offset[1] = (screenY - 400) / 2;

    document.getElementById("gameArea").style.left = `${offset[0]}px`;
    document.getElementById("gameArea").style.top = `${offset[1]}px`;
}