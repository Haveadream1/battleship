export const createCell = () => {
    console.log("create cell");
    const placementSection = document.querySelector(".placement-section");

    const dimension = 100;

    for (let i = 0; i < dimension; i++) {
        const size = 220 / 10;

        const cell = document.createElement("section");
        cell.classList.add("cell");
        cell.style.height = size + 'px';
        cell.style.flexBasis = size + 'px';
        placementSection.appendChild(cell);
    }
}
