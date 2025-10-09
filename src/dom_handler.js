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

export const createShipSection = () => {
    const shipsSection = document.getElementById("ships-section");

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

export const displayHit = (position, isShipHit, parent) => {
    const cells = parent.children;
    for (const cell of cells) {
        let parsedIndex = parseInt(cell.dataset.index)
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
