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

export const createPlayer1Section = () => {
    const mainSection = document.getElementById("main-section");

    const player1Section = document.createElement("section");
    player1Section.setAttribute("id", "player1-section");
    player1Section.classList.add("placement-section");
    mainSection.appendChild(player1Section);

    return player1Section;
}

export const createShipSection = () => {
    const mainSection = document.getElementById("main-section");

    const shipsSection = document.createElement("section");
    shipsSection.setAttribute("id", "ships-section");
    mainSection.appendChild(shipsSection);

    for (let i = 0; i < 5; i++) {
        const section = document.createElement("section");
        shipsSection.appendChild(section);
    }
}

export const createOpponentSection = () => {
    const mainSection = document.getElementById("main-section");

    const opponentSection = document.createElement("section");
    opponentSection.setAttribute("id", "opponent-section");
    opponentSection.classList.add("placement-section");
    mainSection.appendChild(opponentSection);

    return opponentSection;
}

export const createAlertEl = (winnerName) => {
    const main = document.querySelector("main");
    const alertSection = document.createElement("section");
    alertSection.setAttribute("id", "alert-section");
    main.appendChild(alertSection);

    const textAlert = document.createElement("p");
    textAlert.textContent = `Congratulations ${winnerName} !`;
    alertSection.appendChild(textAlert);

    const buttonAlert = document.createElement("button");
    buttonAlert.textContent = "Play again";
    buttonAlert.type = "button";
    buttonAlert.setAttribute("id", "play-again-button");
    alertSection.appendChild(buttonAlert);

    return alertSection;
}

export const createCellEl = (area, size, parent) => {
    const sectionWidth = parent.offsetWidth; 

    for (let i = 0; i < area; i++) {
        const cellSize = sectionWidth / size;

        const cell = document.createElement("span");
        cell.classList.add("cell");
        cell.dataset.index = i; // index to easily target the cell
        cell.style.height = cellSize + 'px';
        cell.style.flexBasis = cellSize + 'px';
        parent.appendChild(cell); 
    }
}

// Clean the background color of each cell not placed
export const cleanGrid = () => {
    const cells = document.querySelectorAll(".cell");
    cells.forEach(cell => {
        if (cell.style.backgroundColor !== "green") {
            cell.style.backgroundColor = "white";
        }
    })
}

export const displayHit = (position, isShipHit, parent) => {
    const cells = parent.children;
    for (const cell of cells) {
        const parsedIndex = parseInt(cell.dataset.index)
        if (parsedIndex === position) {
            if (!isShipHit && cell.style.backgroundColor !== "red") {
                cell.style.backgroundColor = "blue";
                return;
            } else {
                cell.style.backgroundColor = "red";
                return;
            }
        }
    }
}
