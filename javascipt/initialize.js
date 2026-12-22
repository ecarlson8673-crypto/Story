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
let faceWidth = face.getBoundingClientRect().width;
let faceHeight = face.getBoundingClientRect().height;
face.style.display = "";
face.style.left = `${(characterWidth / 2) + offset[0] - (faceWidth / 2)}px`;
face.style.top = `${(characterHeight / 2) + offset[1] + height - characterHeight - (faceHeight / 2)}px`;
