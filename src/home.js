import GameBoard from "./gameBoard.js";
import Player from "./player.js";
import { Ship } from "./ship.js";
import * as domHandler from "./dom_handler.js";

const home = () => {
    const initShipArr = () => {
        const shipLengthArr = [5,4,3,3,2];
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

    const cleanGrid = () => {
        const cells = document.querySelectorAll(".cell");
        cells.forEach(cell => {
            if (cell.style.backgroundColor !== "green") {
                cell.style.backgroundColor = "white";
            }
        })
    }

    const checkStartingColumn = (shipLength, area) => {
        // Depending on the ship length, select the starting index of invalid columns
        let multipleArr;
        switch (shipLength) {
            case 2:
                multipleArr = [9];
                break
            case 3:
                multipleArr = [8, 9];
                break
            case 4:
                multipleArr = [7, 8, 9];
                break
            case 5:
                multipleArr = [6, 7, 8, 9];
                break
            default :
                console.warn("Invalid ship length: ", shipLength);
        }

        // Loop through all cells of the same column
        let invalidStartingPointArr = [];
        for (const point of multipleArr) {
            for (let i = point; i < area; i+=10) {
                invalidStartingPointArr.push(i);
            }
        }
        return invalidStartingPointArr;
    }

    let shipArr;
    const getShipArr = () => {
        shipArr = initShipArr();
        return shipArr;
    }
    getShipArr();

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

    let invalidStartingPointArr = null;
    const displayAvailablePosition = (e, area, gameBoard) => {
        cleanGrid();

        let shipLength = shipArr[0].length;
        console.log(shipLength)
    
        const indexArr = new Array;
        const cells = document.querySelectorAll(".cell");

        invalidStartingPointArr = checkStartingColumn(shipLength, area);

        let parsedIndex = parseInt(e.target.dataset.index)
        let isAllShipPositionValid = checkAllShipPositions(gameBoard, parsedIndex, shipLength);
        console.log(isAllShipPositionValid);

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
        console.log(indexArr);
    }

    const displayShipPlacedPosition = (e, shipLength, gameBoard) => {
        const indexArray = new Array;
        const cells = document.querySelectorAll(".cell");

        let isCellAvailable = false;
        let parsedIndex = parseInt(e.target.dataset.index);

        // Represent the ship legnth in the array of index
        for (let i = 0; i < shipLength; i++) {
            indexArray.push(parsedIndex + i);
        }

        for (const cell of cells) {
            if (indexArray.includes(parseInt(cell.dataset.index))) {
                // Check if we can place the ship at the cell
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
            shipArr.shift();
        }
        return isCellAvailable;
    }

    let placedShips = 0;
    const handleClickEvent = (e, gameBoard) => {
        let shipsArr = initShipArr();
        let numOfShips = shipsArr.length;

        let shipLength = shipArr[0].length;
        console.log(shipLength);

        let isShipPlaced = displayShipPlacedPosition(e, shipLength, gameBoard);
        console.log(isShipPlaced);
        if (isShipPlaced) {
            placedShips++;
            if (placedShips === numOfShips) {
                console.log("STOP, all ships placed");
                
                // Replace the element with a copy of himself and remove all events
                const placementSection = document.getElementById("placement-section");
                placementSection.replaceWith(placementSection.cloneNode(true));
            }
            console.log(placedShips);
        }
    }

    // TODO: switch to a drop
    const placePlayerShips = (placementSection, area, gameBoard) => {

        let overHandler = (e) => displayAvailablePosition(e, area, gameBoard);
        let clickHandler = (e) => handleClickEvent(e, gameBoard);

        placementSection.addEventListener("mouseover", overHandler);
        placementSection.addEventListener("click", clickHandler);
    }

    // ?? Make a check starting point with function ?
    // Place computer ships
    const placeComputerShips = (gameBoard) => {
        let max = gameBoard.board.length - 6; // to avoid overflow
        let min = 1;

        const shipsArr = initShipArr();
        for (const ship of shipsArr) {
            let startingPoint = Math.floor(Math.random() * (max - min) + min);
            gameBoard.placeShip(ship.length, startingPoint);
            console.log(ship.length, startingPoint);
        }
        console.log(gameBoard.board);
    }

    const initPlayerClass = (name, type, boardSize) => {
        let gameBoardObj = new GameBoard(boardSize);
        let playerObj = new Player(name, type, gameBoardObj);

        return {
            obj : playerObj
        }
    }

    // !! Create a function like initPlayerClass to handle button
    // Handle oppent choice
    const createdOpponentChoice = domHandler.createOpponentChoiceEl();

    createdOpponentChoice.player1Btn.addEventListener("click", () => {
        console.log("Player opponent chosen");
        createdOpponentChoice.section.style.visibility = "hidden";
    })
    createdOpponentChoice.computerBtn.addEventListener("click", () => {
        console.log("Computer opponent chosen");
        createdOpponentChoice.section.style.visibility = "hidden";

        let player1 = initPlayerClass("Player1", "Player", 10);
        let computer = initPlayerClass("Computer", "Computer", 10);

        placeComputerShips(computer.obj.gameBoard);

        let placementSection = domHandler.createCellEl(player1.obj.gameBoard.board.length, 10);
        placePlayerShips(placementSection, player1.obj.gameBoard.board.length, player1.obj.gameBoard);
    })
    // Listen to button
        // Init player Class
        // Place computer ships
        // Create cells
        // Place player ships
        // Highlight ship from shipSection
    
    // const displayHit = (hit, e) => {
    //     if (hit === true) {
    //         e.target.style.backgroundColor = "green";
    //     } else {
    //         e.target.style.backgroundColor = "red";
    //     }
    // }
    
    // console.log(localPlayer);

};
export default home;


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