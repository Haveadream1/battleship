export default class Player {
    constructor(name, type, board) {
        this.name = name;
        this.type = type;
        this.board = board; // each player contains their own
    }
}
