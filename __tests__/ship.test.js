// Write a test and make it pass

import { Ship } from "../src/ship.js";

test("Get the ship legnth to be 2", () => {
    const ship = new Ship(2);
    expect(ship.length).toBe(2);
})

test("Get number of hit to be one", () => {
    const ship = new Ship(3); // ship of 3 length
    ship.hit();
    expect(ship.hits).toBe(1);
})

test("Get sunk value to be true", () => {
    const ship = new Ship(2);
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
})
