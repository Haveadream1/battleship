import * as domHandler from "./dom_handler";

class ship {
    constructor(length) {
        this.length = length;
        this.hits = 0;
        this.sunk = false;
    }

    hit() {
        this.hits += 1;
    }

    isSunk() {
        if (this.hits === this.length) {
            return true;
        } else {
            return false;
        }
    }
}

const home = () => {
    domHandler.createCell();
    console.log("create cell");
};
export default home;
