// TTD development, write a test first and make it pass

import { Ship } from "../src/ship.js";

test("Get the ship legnth to be 2", () => {
    const ship = new Ship("Destroyer", 2);
    expect(ship.length).toBe(2);
})

test("Get number of hits to be one", () => {
    const ship = new Ship("Submarine", 3); // ship of length 3
    ship.hit();
    expect(ship.hits).toBe(1);
})

test("Get isSunk value to be true", () => {
    const ship = new Ship("Destroyer", 2);
    ship.hit();
    ship.hit();
    ship.sunk()
    expect(ship.isSunk).toBe(true);
})
