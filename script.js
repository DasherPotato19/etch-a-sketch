const grid = document.querySelector("#grid");

for (let i=0; i<16; i++) {
    // Creates a container
    let container = document.createElement("div");

    // Adds a "row" ID
    container.setAttribute("id", "row");

    // 16 times
    for (let j=0; j<16; j++) {
        // Creates a square
        let square = document.createElement("div");

        // Adds a "square" id
        square.setAttribute("id", "square");
        
        // Adds it to the container
        container.appendChild(square);
    }
    
    // Adds the container to the file
    grid.appendChild(container);

}

// Hover effect
const squares = document.querySelectorAll("#square");

// Change colour function, it works with any kind of colour
function changeColor(cell, colour) {
    cell.style.backgroundColor = colour;
}

// For every single square add an event listener
squares.forEach((square) => {
    square.addEventListener("mouseenter", () => {
        changeColor(square, "#FF0000");
    });
});