// Write a test and make it pass

import Ship from "../src/ship.js";

test("Get number of hit to be one", () => {
    const ship = new Ship(3); // ship of 3 length
    ship.hit();
    expect(ship.hits).toBe(1);
})
