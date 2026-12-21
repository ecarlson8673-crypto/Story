// center game area
let screenX = window.innerWidth;
let screenY = window.innerHeight;

offset[0] = (screenX - width) / 2;
offset[1] = (screenY - height) / 2;

document.getElementById("gameArea").style.left = `${offset[0]}px`;
document.getElementById("gameArea").style.top = `${offset[1]}px`;

// center character for test
document.getElementById("playerOuter").style.display = "";
document.getElementById("playerOuter").style.left = `${screenX / 2}px`;
document.getElementById("playerOuter").style.top = `${screenY / 2}px`;


document.getElementById("ex").innerHTML = "worked";