const cleanGrid = () => {
    const cells = document.querySelectorAll(".cell");
    cells.forEach(cell => {
        cell.style.backgroundColor = "white";
    })
}

const placeBoat = (e) => {
    cleanGrid();
    const length = 3; // Pass as an arg
    const cells = document.querySelectorAll(".cell");

    const indexArray = new Array;
    for (let i = 0; i < length; i++) {
        indexArray.push(parseInt(e.target.dataset.index) + i);
    }

    cells.forEach(cell => {
        if (indexArray.includes(parseInt(cell.dataset.index))) {
            cell.style.backgroundColor = "red";
        }
    })

    console.log(e.target.dataset.index, indexArray);
}


const displayHit = (hit, e) => {
    if (hit === true) {
        e.target.style.backgroundColor = "green";
    } else {
        e.target.style.backgroundColor = "red";
    }
}

export const createCell = () => {
    console.log("Create cell");
    const placementSection = document.querySelector(".placement-section");

    const dimension = 100;

    for (let i = 0; i < dimension; i++) {
        const size = 220 / 10;

        const cell = document.createElement("section");
        cell.classList.add("cell");
        cell.dataset.index = i; // index to easily target the cell
        cell.style.height = size + 'px';
        cell.style.flexBasis = size + 'px';
        cell.addEventListener("mouseover", placeBoat);
        placementSection.appendChild(cell);
    }
}
