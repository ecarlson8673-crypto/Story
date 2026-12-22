document.addEventListener("mousemove", mouseMove);
function mouseMove(event) {
    mouse[0] = event.clientX;
    mouse[1] = event.clientY;

    document.getElementById("ex").innerHTML = mouse;
}

document.addEventListener("mouseup", mouseUp);
function mouseUp() {
    let xAmount = mouse[0] + playerPosition[0];
    let yAmount = mouse[1] + playerPosition[1];

    let hypot = Math.hypot(yAmount, xAmount);

    document.getElementById("ex").innerHTML = hypot;
}