import { Ship } from "./ship";

export default class GameBoard {
    constructor(size) {
        this.board = new Array(size*size).fill("0");
    }

    placeShip(shipLength, startingPoint) {
        for (let i = 0; i < this.board.length; i++) {
            // start the inner loop to represent the ship by length
            if (startingPoint === i) {
                for (let j = 0; j < shipLength; j++) {
                    this.board[i + j] = String(shipLength);
                }
            }
        }
        return this.board;
    }

    receiveAttack(position, ship) { // as we use an array the coordinate is a single int -> index
        if (this.board[position] !== "0") {
            ship.hit();
            this.board[position] = "H";
            console.log("Hitting shot !");
        } else {
            this.board[position] = "M";
            console.log("Missing shot !");
        }
        return this.board;
    }

    // display if all ships have been sunk or not

}
