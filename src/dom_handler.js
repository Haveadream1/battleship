export const createCell = () => {
    console.log("create cell");
    const placementSection = document.querySelector(".placement-section");

    const dimension = 100;

    for (let i = 0; i < dimension; i++) {
        const cell = document.createElement("section");
        cell.classList.add("cell");
        cell.style.width = `${100 / dimension}%`;
        cell.style.height = `${100 / dimension}%`;
        placementSection.appendChild(cell);
    }
}
