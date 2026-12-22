document.addEventListener("mousemove", mouseMove);
function mouseMove(event) {
    mouse[0] = event.clientX;
    mouse[1] = event.clientY;
}

document.addEventListener("mouseup", mouseUp);
function mouseUp() {
    let xAmount = mouse[0] - playerPosition[0];
    let yAmount = mouse[1] - playerPosition[1];

    let greatest = Math.abs(Math.abs(xAmount) > Math.abs(yAmount) ? xAmount : yAmount);

    let angle = Math.atan2(yAmount / greatest, xAmount / greatest);

    xAmount = Math.cos(angle);
    yAmount = Math.sin(angle);

    document.getElementById("ex").innerHTML = "Angle: " + angle + " move by X: " + xAmount + " Y: " + yAmount;
}