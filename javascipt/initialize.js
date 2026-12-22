// center game area
let screenX = window.innerWidth;
let screenY = window.innerHeight;

offset[0] = (screenX - width) / 2;
offset[1] = (screenY - height) / 2;

document.getElementById("gameArea").style.left = `${offset[0]}px`;
document.getElementById("gameArea").style.top = `${offset[1]}px`;

// center character for test
let character = document.getElementById("playerOuter");
character.style.display = "";
character.style.left = `${offset[0]}px`;
let characterHeight = character.getBoundingClientRect().height;
let characterWidth = character.getBoundingClientRect().width;
character.style.top = `${offset[1] + height - characterHeight}px`;

let i = Math.ceil(Math.random() * 6);
let face = document.getElementById(`face${i}`);
let faceLeft = character.getBoundingClientRect().left + 7.5;
let faceTop = character.getBoundingClientRect().top - 10;
face.style.display = "";
face.style.left = `${faceLeft}px`;
face.style.top = `${faceTop}px`;
