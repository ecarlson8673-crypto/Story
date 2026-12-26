{

    document.getElementById("ex").innerHTML = thinSpike;


    // center game area
    let screenX = window.innerWidth;
    let screenY = window.innerHeight;

    document.getElementById("gameArea").style.left = `${(screenX - width) / 2}px`;
    document.getElementById("gameArea").style.top = `${(screenY - height) / 2}px`;

    // start character
    let character = document.getElementById("playerOuter");
    character.style.display = "";
    let characterHeight = character.getBoundingClientRect().height;
    character.style.left = `${0}px`;
    character.style.top = `${height - characterHeight}px`;

    playerPosition[0] = 23;
    playerPosition[1] = height - characterHeight + 23;

    let face = document.getElementById(currentFace);
    let faceLeft = 11;
    let faceTop = (height - characterHeight) - 3;
    face.style.display = "";
    face.style.left = `${faceLeft}px`;
    face.style.top = `${faceTop}px`;

    // add spikes to spike containers
    for (let i = 0; i < thinSpikeposition.length; i++) {
        let container = document.getElementById(`thinSpikeContainer${i}`);

        for (let j = 0; j < thinSpikePosition[i].length; j++) {
            let div = document.createElement("div");
            div.classList.add("text");
            div.id = `thinSpike${i}${j}`;
            div.innerHTML = thinSpike;
            div.style.left = `${thinSpikePosition[i][j][0]}px`;
            div.style.top = `${thinSpikePosition[i][j][1]}px`;
            //div.style.transform = `rotate(${thinSpikePosition[i][j][2]}deg)`;
            div.style.display = "";
            container.appendChild(div);
        }
    }
    for (let i = 0; i < wideSpikePosition.length; i++) {
        let container = document.getElementById(`wideSpikeContainer${i}`);

        for (let j = 0; j < wideSpikePosition[i].length; j++) {
            let div = document.createElement("div");
            div.classList.add("text");
            div.id = `wideSpike${i}${j}`;
            div.innerHTML = wideSpike;
            div.style.left = `${wideSpikePosition[i][j][0]}px`;
            div.style.top = `${wideSpikePosition[i][j][1]}px`;
            div.style.transform = `rotate(${wideSpikePosition[i][j][2]}deg)`;
            container.appendChild(div);
        }
    }
}