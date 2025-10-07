export const createOpponentChoiceEl = () => {
    const main = document.querySelector("main");
    const choiceSection = document.createElement("section");
    choiceSection.setAttribute("id", "opponent-choice-section");
    main.appendChild(choiceSection);

    const textAlert = document.createElement("p");
    textAlert.textContent = "Choose an opponent";
    choiceSection.appendChild(textAlert);

    const btnSection = document.createElement("section");
    btnSection.setAttribute("id", "button-section")
    choiceSection.appendChild(btnSection);

    const player1Btn = document.createElement("button");
    player1Btn.textContent = "Player 1";
    player1Btn.type = "button";
    player1Btn.setAttribute("id", "player1-button");
    btnSection.appendChild(player1Btn);

    const computerBtn = document.createElement("button");
    computerBtn.textContent = "Computer";
    computerBtn.type = "button";
    computerBtn.setAttribute("id", "computer-button");
    btnSection.appendChild(computerBtn);

    console.log("Opponent choice el created");

    return {
        section : choiceSection,
        player1Btn : player1Btn,
        computerBtn : computerBtn,
    }
}

export const createAlertEl = () => {
    const main = document.querySelector("main");
    const alertSection = document.createElement("section");
    alertSection.setAttribute("id", "alert-section");
    main.appendChild(alertSection);

    const textAlert = document.createElement("p");
    textAlert.textContent = "Congratulations";
    alertSection.appendChild(textAlert);

    const buttonAlert = document.createElement("button");
    buttonAlert.textContent = "Play again";
    buttonAlert.type = "button";
    alertSection.appendChild(buttonAlert);

    console.log("Alert created");
}

export const createCellEl = (area, size) => {
    const placementSection = document.getElementById("placement-section");
    const sectionWidth = placementSection.offsetWidth; 

    for (let i = 0; i < area; i++) {
        const cellSize = sectionWidth / size;
        console.log(size);

        const cell = document.createElement("span");
        cell.classList.add("cell");
        cell.dataset.index = i; // index to easily target the cell
        cell.style.height = cellSize + 'px';
        cell.style.flexBasis = cellSize + 'px';
        placementSection.appendChild(cell); 
    }
}


// const cleanGrid = () => {
//     //! The grid should only clean the cells not present in the gameboard
//     const cells = document.querySelectorAll(".cell");
//     cells.forEach(cell => {
//         if (cell.style.backgroundColor !== "green") {
//             cell.style.backgroundColor = "white";
//         }
//     })
// }

// const displayAvailablePosition = (e) => {
//     //TODO: Limit the placement on the border
//     cleanGrid();

//     const length = 3; // Pass as an arg
//     const cells = document.querySelectorAll(".cell");

//     const indexArray = new Array;
//     for (let i = 0; i < length; i++) {
//         // Loop over the length to represent each ship
//         indexArray.push(parseInt(e.target.dataset.index) + i);
//     }

//     cells.forEach(cell => {
//         if (indexArray.includes(parseInt(cell.dataset.index))) {
//             if (cell.style.backgroundColor !== "green") {
//                 cell.style.backgroundColor = "red";
//             }
//         }
//     })
//     console.log(e.target.dataset.index, indexArray);
// }

// const placeBoat = (e) => {
//     const length = 3; // Pass as an arg
//     const cells = document.querySelectorAll(".cell");

//     const indexArray = new Array;
//     for (let i = 0; i < length; i++) {
//         // Loop over the length to represent each boat
//         indexArray.push(parseInt(e.target.dataset.index) + i);
//     }

//     //TODO: Make the grid
//     for (const cell of cells) {
//         if (indexArray.includes(parseInt(cell.dataset.index))) {
//             if (cell.style.backgroundColor !== "green") {
//                 cell.style.backgroundColor = "green";
//             } else {
//                 console.warn("The boat cannot be placed at this position");
//                 break;
//             }
//         }   
//     }
//     console.log(e.target.dataset.index, indexArray);
// }


// const displayHit = (hit, e) => {
//     if (hit === true) {
//         e.target.style.backgroundColor = "green";
//     } else {
//         e.target.style.backgroundColor = "red";
//     }
// }

// export const createCell = () => {
//     console.log("Create cell");
//     const placementSection = document.querySelector(".placement-section");

//     const dimension = 100;

//     for (let i = 0; i < dimension; i++) {
//         const size = 220 / 10;

//         const cell = document.createElement("section");
//         cell.classList.add("cell");
//         cell.dataset.index = i; // index to easily target the cell
//         cell.style.height = size + 'px';
//         cell.style.flexBasis = size + 'px';
//         cell.addEventListener("mouseover", displayAvailablePosition);
//         cell.addEventListener("click", placeBoat);
//         placementSection.appendChild(cell);
//     }
// }
