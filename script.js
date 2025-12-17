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
    grid.appendChild(container)

}