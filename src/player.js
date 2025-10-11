export default class Player {
    constructor(name, type, gameBoard, ships) {
        this.name = name;
        this.type = type;
        this.gameBoard = gameBoard; // each player contains their own
        this.ships = ships;
    }

    reportEndGame() {
        let bool = false;
        for (const ship of this.ships) {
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
