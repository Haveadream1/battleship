const placeBoat = (e) => {
    e.target.style.backgroundColor = "red";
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
        cell.style.height = size + 'px';
        cell.style.flexBasis = size + 'px';
        cell.addEventListener("mouseover", placeBoat);
        placementSection.appendChild(cell);
    }
}
