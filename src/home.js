import GameBoard from "./gameBoard.js";
import Player from "./player.js";
import { Ship } from "./ship.js";
import * as domHandler from "./dom_handler.js";

const home = () => {
    const createdOpponentChoice = domHandler.createOpponentChoiceEl();

    createdOpponentChoice.player1Btn.addEventListener("click", () => {
        console.log("Player opponent chosen");

        createdOpponentChoice.section.style.visibility = "hidden";
    })
     createdOpponentChoice.computerBtn.addEventListener("click", () => {
        console.log("Computer opponent chosen");

        opponentChoiceEl.style.visibility = "hidden";
        
        // player place his boat
    })


    // // Init player and computer
    // let gameBoardPlayer = new GameBoard(10);
    // let localPlayer = new Player("Player1", "Player", gameBoardPlayer);

    // let gameBoardComputer = new GameBoard(10);
    // let computer = new Player("Computer", "Computer", gameBoardComputer);
    
    // const insertShipToArr = () => {
    //     const shipLengthArr = [5,4,3,3,2];
    //     const shipNameArr = ["Carrier", "Battleship", "Cruiser", "Submarine", "Cruiser", "Submarine", "Destroyer"];
    //     let shipsArr = [];

    //     for (let i = 0; i < shipLengthArr.length; i++) {
    //         let name = shipNameArr[i];
    //         let length = shipLengthArr[i];
    //         let ship = new Ship(name, length);

    //         shipsArr.push(ship)
    //     }
    //     return shipsArr
    // }

    // const placeComputerShips = (gameBoard) => {
    //     let max = 94; // to avoid overflow
    //     let min = 1;

    //     const shipsArr = insertShipToArr()
    //     for (const ship of shipsArr) {
    //         let startingPoint = Math.floor(Math.random() * (max - min) + min);
    //         gameBoard.placeShip(ship.length, startingPoint)
    //     }
    //     console.log(gameBoard.board)
    // }
    // placeComputerShips(computer.gameBoard);

    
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
    
    // // Loop through the array of boats
    // // Once the boat is placed go to next one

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
    
    // const createCell = (dimension) => {
    //     console.log("Create cell");
    //     const placementSection = document.querySelector(".placement-section");
    
    //     for (let i = 0; i < dimension; i++) {
    //         const size = 220 / 10;
    
    //         const cell = document.createElement("span");
    //         cell.classList.add("cell");
    //         cell.dataset.index = i; // index to easily target the cell
    //         cell.style.height = size + 'px';
    //         cell.style.flexBasis = size + 'px';
    //         cell.addEventListener("mouseover", displayAvailablePosition);
    //         cell.addEventListener("click", placeBoat);
    //         placementSection.appendChild(cell); 
    //     }
    // }
    // createCell(localPlayer.gameBoard.board.length);

    // console.log(localPlayer);

};
export default home;


// Propose 2 opposants:
    // player
    // computer

// The player place his boats
// Once the button confirmed is press
// Generate the computer grid with his boat (hidden)
// The player and computer will take turn to hit a cell
    // Cell contains a ship -> Hit
    // Cell doesn't contain anything -> Miss
    // Mark already selected cell with H || M
// The game finished when either player or computer get all of their ships sunk
// Congratulate winner -> propose new game