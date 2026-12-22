document.addEventListener("mousemove", mouseMove);
function mouseMove(event) {
    mouse[0] = event.clientX;
    mouse[1] = event.clientY;
}

document.addEventListener("mouseup", mouseUp);
function mouseUp() {
    let xAmount = mouse[0] - playerPosition[0];
    let yAmount = mouse[1] - playerPosition[1];

    let angle = Math.atan2(yAmount, xAmount);

    xAmount = Math.cos(angle);
    yAmount = Math.sin(angle);

    document.getElementById("ex").innerHTML = "Angle: " + angle + " move by X: " + xAmount + " Y: " + yAmount;
}