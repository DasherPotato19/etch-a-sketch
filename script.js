// The grid of squares
const body = document.querySelector("body");

let grid = document.createElement("div");
grid.setAttribute("id", "#grid");

body.appendChild(grid);

// The input field
const gridSizeInput = document.querySelector("#grid-size");

// The "sumbit" button
const submitButton = document.querySelector("#submit");

// Change colour function, it works with any kind of colour
function changeColor(cell) {

    function getLightness(r,g,b) {
        // Make r, g, and b fractions of 1
        r /= 255;
        g /= 255;
        b /= 255;

        // Find greatest and smallest channel values
        let cmin = Math.min(r,g,b),
            cmax = Math.max(r,g,b),
            delta = cmax - cmin,
            h = 0,
            s = 0,
            l = 0;
        
        if (delta == 0)
            h = 0;
        // Red is max
        else if (cmax == r)
            h = ((g - b) / delta) % 6;
        // Green is max
        else if (cmax == g)
            h = (b - r) / delta + 2;
        // Blue is max
        else
            h = (r - g) / delta + 4;

        h = Math.round(h * 60);
    
        // Make negative hues positive behind 360°
        if (h < 0)
            h += 360;

        // Calculate lightness
        l = (cmax + cmin) / 2;

        // Calculate saturation
        s = delta == 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
    
        // Multiply l and s by 100
        s = +(s * 100).toFixed(1);
        l = +(l * 100).toFixed(1);

        return l;
    }
    // Get the r, g and b
    let c = getComputedStyle(cell).backgroundColor;
    let r = 255;
    let g = 255;
    let b = 255;
    let colorsRGB = [];

    if (c[3] !== "a") {
        colorsRGB = c.slice(4).split(", ");
        r = parseInt(colorsRGB[0]);
        g = parseInt(colorsRGB[1]);
        b = parseInt(colorsRGB[2].slice(0, -1));
    }

    let lightness = getLightness(r, g, b);

    let hue = Math.floor(Math.random() * 360);
    let saturation = Math.floor(Math.random() * 100);
    let brightness = lightness - 10;

    let color = `hsl(${hue}, ${saturation}%, ${brightness}%)`;
    cell.style.backgroundColor = color;
}

// Function to create a grid
function createGrid(size) {

    // Removes the rows
    let rows = document.querySelectorAll("#row");
    rows.forEach((row) => {
        grid.removeChild(row);
    });

    for (let i=0; i<size; i++) {
        // Creates a container
        let container = document.createElement("div");

        // Adds a "row" ID
        container.setAttribute("id", "row");

        // 16 times
        for (let j=0; j<size; j++) {
            // Creates a square
            let square = document.createElement("div");

            // Adds a "square" id
            square.setAttribute("id", "square");

            // Adds width and height
            square.style.width = `${100 / size}%`;
            square.style.height = `${100}%`;
            square.style.outline = "1px solid black";

            square.style.backgroundColor = "white";
        
            // Adds it to the container
            container.appendChild(square);
        }

        container.style.height = `${100 / size}%`;
    
        // Adds some extra format
        grid.style.margin = "0px auto";
        grid.style.backgroundColor = "white";

        // Adds the container to the file
        grid.appendChild(container);
    }

    // Sets the new width of the container
    grid.style.width = "600px";
    grid.style.height = "600px";
    grid.style.outline = "5px solid black";

    // Hover effect
    const squares = document.querySelectorAll("#square");

    // For every single square add an event listener
    squares.forEach((square) => {
        square.addEventListener("mouseenter", () => {
            changeColor(square);
        });
});
}

// Original grid
createGrid(16);

// When you submit
submitButton.addEventListener(("click"), () => {
    createGrid(gridSizeInput.value);
});

