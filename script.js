const container = document.querySelector("#container");
const button = document.querySelector("#resize");

function createGrid(size) {
    container.innerHTML = "";

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = `${100 / size}%`;
        square.style.height = `${100 / size}%`;

        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = "black";
        });

        container.appendChild(square);
    }
}

button.addEventListener("click", () => {
    const size = Number(prompt("Enter grid size (1-100):"));

    if (Number.isInteger(size) && size >= 1 && size <= 100) {
        createGrid(size);
    } else {
        alert("Please enter a whole number from 1 to 100.");
    }
});

createGrid(16);