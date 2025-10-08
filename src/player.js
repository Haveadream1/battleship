export default class Player {
    constructor(name, type, gameBoard, ships) {
        this.name = name;
        this.type = type;
        this.gameBoard = gameBoard; // each player contains their own
        this.ships = ships;
    }
}
