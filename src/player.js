export default class Player {
    constructor(name, type, gameBoard) {
        this.name = name;
        this.type = type;
        this.gameBoard = gameBoard; // each player contains their own
    }
}
