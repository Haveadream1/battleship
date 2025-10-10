export default class GameBoard {
    constructor(size) {
        this.board = new Array(size*size).fill("0");
    }

    placeShip(shipLength, startingPoint) {
        for (let i = 0; i < this.board.length; i++) {
            // start the inner loop to represent the ship by length
            if (startingPoint === i) {
                for (let j = 0; j < shipLength; j++) {
                    if (this.board[i + j] !== "0") { // Check if the cell is free
                        return false   
                    } else {
                        this.board[i + j] = String(shipLength);
                    }
                }
            }
        }
        return true
    }

    attackShip(position, ship, isShipHit) { // as we use an array the coordinate is a single int -> index
        if (isShipHit) { 
            ship.hit();

            this.board[position] = "H";
            console.log("Hitting shot !");

            ship.sunk(); // Depending on condition, either sunk or ignore
        } else {
            this.board[position] = "M";
            console.log("Missing shot !");
        }
        return this.board;
    }

    // !! Correct method, change of class
    reportEndGame(ships) {
        let bool = false;
        for (const ship of ships) {
            if (ship.isSunk === true) {
                console.log(ship);
                bool = true;
            } else if (ship.isSunk === false) {
               return false;
            }
        }
        return bool;
    }
}
