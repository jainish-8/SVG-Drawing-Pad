const svg = document.getElementById("box");
const clearBtn = document.getElementById("clear");

let drawing = false;
let currentLine = null;

function getMousePos(event) {
    const rect = svg.getBoundingClientRect();
    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };
}

svg.addEventListener("mousedown", (event) => {
    drawing = true;

    const pos = getMousePos(event);

    currentLine = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "polyline"
    );

    currentLine.setAttribute("points", pos.x + "," + pos.y);
    currentLine.setAttribute("stroke", "black");
    currentLine.setAttribute("stroke-width", "2");
    currentLine.setAttribute("fill", "none");

    svg.appendChild(currentLine);
});

svg.addEventListener("mousemove", (event) => {
    if (!drawing) return;

    const pos = getMousePos(event);
    let points = currentLine.getAttribute("points");
    points += " " + pos.x + "," + pos.y;
    currentLine.setAttribute("points", points);
});

function stopDrawing() {
    drawing = false;
    currentLine = null;
}

svg.addEventListener("mouseup", stopDrawing);
svg.addEventListener("mouseleave", stopDrawing);

clearBtn.addEventListener("click", () => {
    svg.innerHTML = "";
});
