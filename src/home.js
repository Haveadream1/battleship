import GameBoard from "./gameBoard.js";
import Player from "./player.js";
import { Ship } from "./ship.js";
import * as domHandler from "./dom_handler.js";

const home = () => {
    const green = "rgb(168, 238, 188)";
    const rose = "rgb(238, 182, 182)";
    const orange = "rgb(245, 210, 154)";

    const initShipArr = () => {
        const shipLengthArr = [6,5,4,3,2];
        const shipNameArr = ["Carrier", "Battleship", "Cruiser", "Submarine", "Destroyer"];
        let shipsArr = [];

        for (let i = 0; i < shipLengthArr.length; i++) {
            let name = shipNameArr[i];
            let length = shipLengthArr[i];
            let ship = new Ship(name, length);

            shipsArr.push(ship);
        }
        return shipsArr;
    }

    // Depending on the ship length, select the starting index of invalid columns
    const checkStartingColumn = (shipLength, area) => {
        let multipleArr = [];
        switch (shipLength) {
            case 2:
                multipleArr = [9];
                break;
            case 3:
                multipleArr = [8, 9];
                break;
            case 4:
                multipleArr = [7, 8, 9];
                break;
            case 5:
                multipleArr = [6, 7, 8, 9];
                break;
            case 6:
                multipleArr = [5, 6, 7, 8, 9];
                break;
            default :
                console.warn("Invalid ship length: ", shipLength);
        }

        let invalidStartingPointArr = []; // After each func call, reset arr;

        // Loop through all cells of the same column
        for (const point of multipleArr) {
            for (let i = point; i < area; i+=10) {
                invalidStartingPointArr.push(i);
            }
        }
        return invalidStartingPointArr;
    }

    // Check positions of a ship, whether it's on top of another or not
    const checkAllShipPositions = (gameBoard, parsedIndex, shipLength) => {
        let isPositionTaken;
        for (let i = 0; i < shipLength; i++) {
            if (gameBoard.board[parsedIndex + i] === "0") {
                isPositionTaken = true;
            } else {
                return false;
            }
        }
        return isPositionTaken;
    } 

    const getRemainingShip = (ships) => {
        for (const ship of ships) {
            if (ship.isPlaced === false) {
                return ship;
            }
        }
    }

    let invalidStartingPointArr = null;
    const displayAvailablePosition = (e, area, player1, gameBoard) => {
        domHandler.cleanGrid();

        const ship = getRemainingShip(player1.obj.ships);
        const shipLength = ship.length;
        const cells = document.querySelectorAll(".cell");

        const parsedIndex = parseInt(e.target.dataset.index);
        const isAllShipPositionValid = checkAllShipPositions(gameBoard, parsedIndex, shipLength);
    
        let indexArr = [];

        invalidStartingPointArr = checkStartingColumn(shipLength, area);

        // Check starting column and ship position
        for (let i = 0; i < shipLength; i++) {
            if (invalidStartingPointArr.includes(parsedIndex) || !isAllShipPositionValid) {
                indexArr.push("I"); // For invalid cell
            } else {
                indexArr.push(parsedIndex + i);
            }
        }

        // Visualize the ships
        cells.forEach(cell => {
            if (indexArr.includes(parseInt(cell.dataset.index))) {
                if (cell.style.backgroundColor !== green) {
                    cell.style.backgroundColor = orange;
                }
            }
        })
        console.log(invalidStartingPointArr);
    }

    const displayShipPlacedPosition = (e, shipLength, gameBoard) => {
        if (e.target === null || typeof e.target === undefined) console.warn("Target is invalid");

        const cells = document.querySelectorAll(".cell");
        const parsedIndex = parseInt(e.target.dataset.index);

        let indexArray = [];
        let isCellAvailable = false;

        // Represent the ship legnth in the array of index
        for (let i = 0; i < shipLength; i++) {
            indexArray.push(parsedIndex + i);
        }

        for (const cell of cells) {
            if (indexArray.includes(parseInt(cell.dataset.index))) {
                // Visual check for cell availability
                if (cell.style.backgroundColor !== green && cell.style.backgroundColor !== rose) {
                    console.log("NOT")
                    cell.style.backgroundColor = green;

                    isCellAvailable = true;
                } else {
                    console.warn("The boat cannot be placed at this position");
                    isCellAvailable = false;
                    break;
                }   
            }   
        }
        if (isCellAvailable) gameBoard.placeShip(shipLength, parsedIndex);
    
        return isCellAvailable;
    }
    
    // Return the ship corresponding to the value in the board
    const getShip = (boardPosition, ships) => {
        switch (boardPosition) {
            case "6":
                return ships[0];             
            case "5":
                return ships[1];               
            case "4":
                return ships[2];
            case "3":
                return ships[3];
            case "2":
                return ships[4];
            default:
                console.warn("Error: Case not handled");
        }
    }

    let randomIndexArr = []; // After each func call, reset arr;
    // Recursive func, to have a different index
    const getRandomIndex = (max, min) => {
        let randomPosition = Math.floor(Math.random() * (max - min) + min);
        if (!randomIndexArr.includes(randomPosition)) {
            randomIndexArr.push(randomPosition);

            return randomPosition;
        }
        getRandomIndex(max, min);
    }

    const attackPlayer = (player1) => {
        const player1GameBoard = player1.obj.gameBoard;
        const max = 100;
        const min = 0;
        const randomPosition = getRandomIndex(max, min);

        const ships = player1.obj.ships;
        const possibleLength = ["6","5","4","3","2"];

        let ship;
        let isShipHit = false;

        // Check if position hit a ship
        if (possibleLength.includes(player1GameBoard.board[randomPosition])) {
            ship = getShip(player1GameBoard.board[randomPosition], ships);
            isShipHit = true;
        }
        const player1Section = document.getElementById("player1-section");
        domHandler.displayHit(randomPosition, isShipHit, player1Section);
        player1GameBoard.attackShip(randomPosition, ship, isShipHit);

        console.log(randomIndexArr.sort());
        console.log("Player obj: ", player1);
    }

    let playerCellsArr = [];
    const handlePlayer1ClickAttack = (e, opponentSection, computer) => {
        if (e.target === null || typeof e.target === undefined) console.warn("Target is invalid");

        const computerGameBoard = computer.obj.gameBoard;
        const cellIndex = parseInt(e.target.dataset.index);

        const ships = computer.obj.ships;
        const possibleLength = ["6","5","4","3","2"];

        let ship;
        let isShipHit = false;

        // Retrieve ship from the cell touched
        if (possibleLength.includes(computerGameBoard.board[cellIndex])) {
            isShipHit = true;
            ship = getShip(computerGameBoard.board[cellIndex], ships);
        }
        playerCellsArr.push(e.target.dataset.index);
        computerGameBoard.attackShip(cellIndex, ship, isShipHit);
        domHandler.displayHit(cellIndex, isShipHit, opponentSection);

        console.log("Computer obj: ", computer);
    }

    async function attackComputer(computer) {
        // Promise allow the function to pause, until resolve is called
        return new Promise((resolve, reject) => { // resolve for success, reject for fail
            const computerGameBoard = computer.obj.gameBoard;

            const shipsSection = document.getElementById("ships-section");
            if (shipsSection) shipsSection.remove();
            
            let opponentSection = document.getElementById("opponent-section");
            if (!opponentSection) {
                opponentSection = domHandler.createOpponentSection();
                domHandler.createCellEl(computerGameBoard.board.length, 10, opponentSection);
            }

            let clickHandler = (e) => {
                handlePlayer1ClickAttack(e, opponentSection, computer);
                resolve(); // Send a signal after completion of the handler
            };
            
            // Check position if position is already choosen before, remove the event for this cell
            for (const cell of opponentSection.children) {
                if (!playerCellsArr.includes(cell.dataset.index)) {
                    cell.addEventListener("click", clickHandler, {once : true});
                }
            }
        })
    }   

    const removeCellEvents = () => {
        const opponentSection = document.getElementById("opponent-section");
        for (const cell of opponentSection.children) {
            cell.replaceWith(cell.cloneNode(true));
        }
    }

    // Remove all created DOM elements
    const handlePlayAgainBtn = (alertSection, mainSection) => {
        console.log("PLAY AGAIN");

        mainSection.style.filter = "blur(0px)";
        alertSection.remove();

        const player1Section = document.getElementById("player1-section");
        player1Section.remove();

        const opponentSection = document.getElementById("opponent-section");
        opponentSection.remove();

        const createdOpponentChoice = domHandler.createOpponentChoiceEl();
        handleGameInit(createdOpponentChoice);
    }

    const resetVariables = () => {
        if (invalidStartingPointArr) invalidStartingPointArr = null;

        if (randomIndexArr) randomIndexArr = [];

        if (playerCellsArr) playerCellsArr = [];

        if (placedShips) placedShips = 0;
    }

    const handleEndGame = (winnerName) => {
        resetVariables();
        domHandler.changeMainText("");

        const alertSection = domHandler.createAlertEl(winnerName);

        const mainSection = document.getElementById("main-section");
        mainSection.style.filter = "blur(5px)";

        const playAgainBtn = document.getElementById("play-again-button");
        playAgainBtn.addEventListener("click", () => handlePlayAgainBtn(alertSection, mainSection));
    }

    const handleAttackLoop = async (player1, computer) => {
        let isPlayerWinner = false;
        let isOpponentWinner = false;
        
        let turnCounter = 0;
        while (!isPlayerWinner || !isOpponentWinner) {
            isPlayerWinner = computer.obj.reportEndGame();
            isOpponentWinner = player1.obj.reportEndGame();
            console.log(`Player won: ${isPlayerWinner}, Computer won: ${isOpponentWinner}`);

            if (turnCounter >= 200) break;

            if (isPlayerWinner || isOpponentWinner) {
                removeCellEvents();
                const winnerName = isPlayerWinner ? "Player1" : "Computer";
                handleEndGame(winnerName);
                break;
            }
            turnCounter++;

            // Wait for player to hit a cell, to pass turn to opponent
            await attackComputer(computer);
            attackPlayer(player1);
        }
    }

    let placedShips = 0;
    const placePlayer1Ship = (e, player1, computer, player1Section) => {
        if (e.target === null || typeof e.target === undefined) console.warn("Target is invalid");

        const player1GameBoard = player1.obj.gameBoard;

        const ship = getRemainingShip(player1.obj.ships);
        const shipLength = ship.length;
        const numOfShips = player1.obj.ships.length;

        const isShipPlaced = displayShipPlacedPosition(e, shipLength, player1GameBoard);

        if (isShipPlaced) {
            ship.isPlaced = true;
            placedShips++;

            if (placedShips === numOfShips) {
                console.log("STOP, all ships placed");
                domHandler.changeMainText("Let the naval war begin !");
                
                // Replace the element with a copy of himself and remove all events
                player1Section.replaceWith(player1Section.cloneNode(true));

                handleAttackLoop(player1, computer);
            }
        }
    }

    // TODO: switch to a drop
    const placePlayerShips = (player1Section, player1, computer) => {
        const area =  player1.obj.gameBoard.board.length;
        const player1GameBoard = player1.obj.gameBoard;

        let overHandler = (e) => displayAvailablePosition(e, area, player1, player1GameBoard);
        let clickHandler = (e) => placePlayer1Ship(e, player1, computer, player1Section);

        player1Section.addEventListener("mouseover", overHandler);
        player1Section.addEventListener("click", clickHandler);
    }

    const placeComputerShips = (computer) => {
        const gameBoard = computer.obj.gameBoard;
        const area = gameBoard.board.length;
        const max = gameBoard.board.length - 6; // to avoid overflow
        const min = 1;

        const shipsArr = computer.obj.ships;
        const maxAttemps = 100;

        for (const ship of shipsArr) {
            let attemps = 0;

            // Loop until each starting columns and empty cell are selectioned
            while (ship.isPlaced === false && attemps < maxAttemps) {
                attemps++;

                const startingPoint = getRandomIndex(max, min);
                const invalidStartingPointArr = checkStartingColumn(ship.length, area);
                const isAllShipPositionValid = checkAllShipPositions(gameBoard, startingPoint, ship.length);
            
                if (!invalidStartingPointArr.includes(startingPoint) && isAllShipPositionValid) {
                    gameBoard.placeShip(ship.length, startingPoint);
                    ship.isPlaced = true;

                    console.log(ship.length, startingPoint);
                }
            }
        }
        invalidStartingPointArr = [];
        randomIndexArr = [];

        console.log(gameBoard.board);
    }   

    const initPlayerClass = (name, type, boardSize) => {
        const gameBoardObj = new GameBoard(boardSize);
        const ships = initShipArr();
        const playerObj = new Player(name, type, gameBoardObj, ships);

        return {
            obj : playerObj
        }
    }

    const handlePlayer1Btn = (createdOpponentChoice) => {
        console.log("Player opponent chosen");
        createdOpponentChoice.section.remove();
        domHandler.changeMainText("Place your battleships");
    }
    const handleComputerBtn = (createdOpponentChoice) => {
        console.log("Computer opponent chosen");
        createdOpponentChoice.section.remove();
        domHandler.changeMainText("Place your battleships");

        const player1Section = domHandler.createPlayer1Section();
        domHandler.createShipSection();
    
        const player1 = initPlayerClass("Player1", "Player", 10);
        const computer = initPlayerClass("Computer", "Computer", 10);

        placeComputerShips(computer);

        domHandler.createCellEl(player1.obj.gameBoard.board.length, 10, player1Section);
        placePlayerShips(player1Section, player1, computer);

        console.log(player1, computer);
    }

    // !! Review tests
    const createdOpponentChoice = domHandler.createOpponentChoiceEl();
    const handleGameInit = (createdOpponentChoice) => {
        createdOpponentChoice.player1Btn.addEventListener("click", () => handlePlayer1Btn(createdOpponentChoice));
        createdOpponentChoice.computerBtn.addEventListener("click", () => handleComputerBtn(createdOpponentChoice));
    };
    handleGameInit(createdOpponentChoice);
};
export default home;

// handleGameInit -> (createPlayer1Section, createShipSection,initPlayerClass, initPlayerClass, placeComputerShips, createCellEl) 
// -> placePlayerShips -> (overHandler, clickHandler)
// -> 
// Listen to button
    // Init player Class
    // Place computer ships
    // Create cells
    // Place player ships
    // Highlight ship from shipSection

// Cell color code:
    // No color, white -> free, invalid
    // Yellow -> potential ship position
    // Green -> placed ship
    // Blue -> missed hit
    // Red -> touched hit

// Propose 2 opposants:
    // player
    // computer
// Place computer ships

// The player place his ships
// Once the button confirmed is press
// Generate the computer grid with his boat (hidden)
// The player and computer will take turn to hit a cell
    // Cell contains a ship -> Hit
    // Cell doesn't contain anything -> Miss
    // Mark already selected cell with H || M
// The game finished when either player or computer get all of their ships sunk
// Congratulate winner -> propose new game