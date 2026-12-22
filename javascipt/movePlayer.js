document.addEventListener("mousemove", mouseMove());
function mouseMove(event) {
    mouse[0] = event.clientX;
    mouse[1] = event.clientY;

    document.getElementById("ex").innerHTML = mouse;
}

document.addEventListener("mouseup", mouseUp());
function mouseUp() {
    
}