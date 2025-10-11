import GameBoard from "./gameBoard.js";
import Player from "./player.js";
import { Ship } from "./ship.js";
import * as domHandler from "./dom_handler.js";

const home = () => {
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

        // Loop through all cells of the same column
        let invalidStartingPointArr = []; // After each func call, reset arr;
        for (const point of multipleArr) {
            for (let i = point; i < area; i+=10) {
                invalidStartingPointArr.push(i);
            }
        }
        return invalidStartingPointArr;
    }

    let shipArr = initShipArr();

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
                console.log(ship, ships);
                return ship;
            }
        }
    }

    let invalidStartingPointArr = null;
    const displayAvailablePosition = (e, area, player1, gameBoard) => {
        domHandler.cleanGrid();

        // !! ISSUE identified length
        let ship = getRemainingShip(player1.obj.ships);
        let shipLength = ship.length;
        console.log(ship, shipLength);
    
        let indexArr = [];
        const cells = document.querySelectorAll(".cell");

        invalidStartingPointArr = checkStartingColumn(shipLength, area);

        let parsedIndex = parseInt(e.target.dataset.index);
        let isAllShipPositionValid = checkAllShipPositions(gameBoard, parsedIndex, shipLength);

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
                if (cell.style.backgroundColor !== "green") {
                    cell.style.backgroundColor = "orange";
                }
            }
        })
        console.log(invalidStartingPointArr);
        // invalidStartingPointArr = [];

        //console.log(indexArr);
    }

    const displayShipPlacedPosition = (e, shipLength, gameBoard) => {
        if (e.target === null || e.target === undefined) console.warn("Target is invalid");

        let indexArray = [];
        const cells = document.querySelectorAll(".cell");

        let isCellAvailable = false;
        let parsedIndex = parseInt(e.target.dataset.index);

        // Represent the ship legnth in the array of index
        for (let i = 0; i < shipLength; i++) {
            indexArray.push(parsedIndex + i);
        }

        for (const cell of cells) {
            if (indexArray.includes(parseInt(cell.dataset.index))) {
                // Visual check for cell availability
                if (cell.style.backgroundColor !== "green" && cell.style.backgroundColor !== "white" ) {
                    cell.style.backgroundColor = "green";

                    isCellAvailable = true;
                } else {
                    console.warn("The boat cannot be placed at this position");
                    isCellAvailable = false;
                    break;
                }   
            }   
        }

        if (isCellAvailable) {
            gameBoard.placeShip(shipLength, parsedIndex);
            // shipArr.shift();
        }
        return isCellAvailable;
    }
    
    // Return the ship corresponding to the value in the board
    const getShip = (boardPosition, ships) => {
        //console.log(boardPosition)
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

    let missedHitCounter = 0;
    let isShipHit = false;

    const attackPlayer = (player1) => {
        let player1GameBoard = player1.obj.gameBoard;

        let max = 100;
        let min = 0;
        let randomPosition = getRandomIndex(max, min);
        console.log(randomIndexArr.sort());

        let ship = null;
        let ships = player1.obj.ships;
        let possibleLength = ["6","5","4","3","2"];

        // Check if position hit a ship
        if (possibleLength.includes(player1GameBoard.board[randomPosition])) {
            ship = getShip(player1GameBoard.board[randomPosition], ships);
            isShipHit = true;
        } else {
            missedHitCounter++;
            isShipHit = false;
        }

        const player1Section = document.getElementById("player1-section");

        player1GameBoard.attackShip(randomPosition, ship, isShipHit);
        domHandler.displayHit(randomPosition, isShipHit, player1Section);
        console.log("Player obj: ", player1);
    }

    let playerCellsArr = [];
    const handlePlayer1ClickEvent = (e, opponentSection, computer) => {
        if (e.target === null || e.target === undefined) console.warn("Target is invalid");

        let computerGameBoard = computer.obj.gameBoard;
        let cellIndex = parseInt(e.target.dataset.index);
        let isShipHit;

        let ship = null;
        let ships = computer.obj.ships;
        let possibleLength = ["6","5","4","3","2"];

        playerCellsArr.push(e.target.dataset.index);

        // Retrieve ship from the cell touched
        if (possibleLength.includes(computerGameBoard.board[cellIndex])) {
            ship = getShip(computerGameBoard.board[cellIndex], ships);
            
            isShipHit = true;
        } else {
            isShipHit = false;
        }

        computerGameBoard.attackShip(cellIndex, ship, isShipHit);
        domHandler.displayHit(cellIndex, isShipHit, opponentSection);
        console.log("Computer obj: ", computer);
    }

    async function attackComputer(computer) {
        // Promise allow the function to pause, until resolve is called
        return new Promise((resolve, reject) => { // resolve for success, reject for fail
            let computerGameBoard = computer.obj.gameBoard;

            const shipsSection = document.getElementById("ships-section");
            if (shipsSection) {
                shipsSection.remove();
            }
            
            let opponentSection = document.getElementById("opponent-section");
            if (opponentSection === null) {
                opponentSection = domHandler.createOpponentSection();
                domHandler.createCellEl(computerGameBoard.board.length, 10, opponentSection);
            }

            let clickHandler = (e) => {
                handlePlayer1ClickEvent(e, opponentSection, computer);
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

    let turnCounter = 0;
    let winnerName;

    //TODO: RESET ALL ARRAYS
    const handleEndGame = (winnerName) => {
        shipArr = initShipArr();
        invalidStartingPointArr = null;
        randomIndexArr = [];
        missedHitCounter = 0;
        isShipHit = false;
        playerCellsArr = [];
        turnCounter = 0;
        placedShips = 0;

        const alertSection = domHandler.createAlertEl(winnerName);

        const mainSection = document.getElementById("main-section");
        mainSection.style.filter = "blur(5px)";

        const playAgainBtn = document.getElementById("play-again-button");
        playAgainBtn.addEventListener("click", (e) => {
            console.log("PLAY AGAIN");

            alertSection.remove();
            mainSection.style.filter = "blur(0px)";

            const player1Section = document.getElementById("player1-section");
            player1Section.remove();

            const opponentSection = document.getElementById("opponent-section");
            opponentSection.remove();

            const createdOpponentChoice = domHandler.createOpponentChoiceEl();
            handleGameInit(createdOpponentChoice);
        })
    }

    const mainAttackHandler = async (player1, computer) => {
        let player1GameBoard = player1.obj.gameBoard;
        let computerGameBoard = computer.obj.gameBoard;

        //console.log(player1GameBoard.board, " \n", computerGameBoard.board);

        // Create a while loop, add a security after 100 play
        console.log(computer.obj.ships);
        let isPlayerWinner = computerGameBoard.reportEndGame(computer.obj.ships);
        let isOpponentWinner = player1GameBoard.reportEndGame(player1.obj.ships);
        
        while (isPlayerWinner === false || isOpponentWinner === false) {
            isPlayerWinner = computerGameBoard.reportEndGame(computer.obj.ships);
            isOpponentWinner = player1GameBoard.reportEndGame(player1.obj.ships);
            console.log(isPlayerWinner, isOpponentWinner);

            if (turnCounter === 200) { // while loop security
                break;
            } else if (isPlayerWinner || isOpponentWinner)  {
                removeCellEvents();

                if (isPlayerWinner) {
                    winnerName = "Player1";
                    console.warn("Player1 WIN !");
                } else {
                    winnerName = "Computer";
                    console.warn("Opponent WIN !");
                }
                handleEndGame(winnerName);

                break;
            } else {
                turnCounter++;
                
                // Wait for player to hit a cell, to run the next function
                await attackComputer(computer);
                attackPlayer(player1);
            }
        }
    }

    let placedShips = 0;
    const handleClickEvent = (e, player1, computer) => {
        if (e.target === null || e.target === undefined) console.warn("Target is invalid");

        let player1GameBoard = player1.obj.gameBoard;

        let ship = getRemainingShip(player1.obj.ships);
        let shipLength = ship.length;
        let numOfShips = player1.obj.ships.length;

        let isShipPlaced = displayShipPlacedPosition(e, shipLength, player1GameBoard);

        if (isShipPlaced) {
            ship.isPlaced = true;
            placedShips++;

            if (placedShips === numOfShips) {
                console.log("STOP, all ships placed");
                
                // Replace the element with a copy of himself and remove all events
                const player1Section = document.getElementById("player1-section");
                player1Section.replaceWith(player1Section.cloneNode(true));

                mainAttackHandler(player1, computer);
            }
        }
    }

    // TODO: switch to a drop
    const placePlayerShips = (player1Section, player1, computer) => {
        let area =  player1.obj.gameBoard.board.length;
        let player1GameBoard = player1.obj.gameBoard;

        let overHandler = (e) => displayAvailablePosition(e, area, player1, player1GameBoard);
        let clickHandler = (e) => handleClickEvent(e, player1, computer);

        player1Section.addEventListener("mouseover", overHandler);
        player1Section.addEventListener("click", clickHandler);
    }

    const placeComputerShips = (computer) => {
        let gameBoard = computer.obj.gameBoard;
        let area = gameBoard.board.length;
        let max = gameBoard.board.length - 6; // to avoid overflow
        let min = 1;

        let shipsArr = computer.obj.ships;
        const maxAttemps = 100;

        for (const ship of shipsArr) {
            let attemps = 0;

            // Loop until each starting columns and empty cell are selectioned
            while (ship.isPlaced === false && attemps < maxAttemps) {
                attemps++;

                let startingPoint = getRandomIndex(max, min);
                let invalidStartingPointArr = checkStartingColumn(ship.length, area);
                let isAllShipPositionValid = checkAllShipPositions(gameBoard, startingPoint, ship.length);
            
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
        let gameBoardObj = new GameBoard(boardSize);
        let ships = initShipArr();
        let playerObj = new Player(name, type, gameBoardObj, ships);

        return {
            obj : playerObj
        }
    }

    const handlePlayer1Btn = () => {
        console.log("Player opponent chosen");
        createdOpponentChoice.section.remove();
    }
    const handleComputerBtn = () => {
        console.log("Computer opponent chosen");
        createdOpponentChoice.section.remove();

        const player1Section = domHandler.createPlayer1Section();
        domHandler.createShipSection();
    
        let player1 = initPlayerClass("Player1", "Player", 10);
        let computer = initPlayerClass("Computer", "Computer", 10);
        console.log(player1, computer);

        placeComputerShips(computer);

        domHandler.createCellEl(player1.obj.gameBoard.board.length, 10, player1Section);
        placePlayerShips(player1Section, player1, computer);
    }

    // !! Review tests
    const createdOpponentChoice = domHandler.createOpponentChoiceEl();

    const handleGameInit = (createdOpponentChoice) => {
        createdOpponentChoice.player1Btn.addEventListener("click", handlePlayer1Btn);
        createdOpponentChoice.computerBtn.addEventListener("click", handleComputerBtn);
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