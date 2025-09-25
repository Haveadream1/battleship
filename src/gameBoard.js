import { Ship } from "./ship";

export default class GameBoard {
    constructor(size) {
        this.board = new Array(size*size).fill("0");
    }

    // place ship starting at a defined point
    placeShip(shipLength, startingPoint) {
        // loop through the array
        for (let i = 0; i < this.board.length; i++) {
            // start the loop to assign the boat
            if (startingPoint === i) {
                for (let j = 0; j < shipLength; j++) {
                    this.board[i + j] = String(shipLength)
                }
            }
        }
        return this.board;
    }
  
    // position is  a pair or coordinate 

    // determine if the the attack hit a ship or not
        // call hit function on the correct ship
        // or
        // record the coordinates of the misssing hit
            // Should keep track of it to display on the gameboard
    // receiveAttack(position) {

    // }

    // display if all ships have been sunk or not

}
