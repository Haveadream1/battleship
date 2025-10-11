export class Ship {
    constructor(name, length) {
        this.name = name
        this.length = length;
        this.hits = 0;
        this.isSunk = false;
        this.isPlaced = false;
    }

    hit() {
        if (this.isSunk === false) {
            this.hits += 1;
        } else {
            console.warn("Ship is already sunk");
        }
    }

    sunk() {
        if (this.hits === this.length) {
            this.isSunk = true;
        } else {
            return;
        }
    }
}
