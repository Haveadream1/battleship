export class Ship {
    constructor(length) {
        this.length = length;
        this.hits = 0;
        this.sunk = false;
    }

    hit() {
        if (this.sunk === false) {
            this.hits += 1;
        } else {
            console.warn("Ship is already sunk");
        }
    }

    isSunk() {
        if (this.hits === this.length) {
            return true;
        } else {
            return false;
        }
    }
}
