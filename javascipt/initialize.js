{
    // center game area
    let screenX = Window.innerWidth;
    let screenY = Window.innerHeight;

    offset[0] = (screenX - 800) / 2;
    offset[1] = (screenY - 400) / 2;

    document.getElementById("gameArea").style.left = `${offset[0]}px`;
    document.getElementById("gameArea").style.top = `${offset[1]}px`;

    // center character for test
    /*document.getElementById("playerOuter").style.display = "";
    document.getElementById("playerOuter").style.left = `${screenX / 2}px`;
    document.getElementById("playerOuter").style.top = `${screenY / 2}px`;*/
    document.getElementById("ex").innerHTML = "worked " + screenX;
}