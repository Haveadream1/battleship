import GameBoard from "../src/gameBoard.js";
import { Ship } from "../src/ship.js";

test("Get the lenght of the board to be 100", () => {
    const gameBoard = new GameBoard(10);
    expect(gameBoard.board.length).toBe(100);
})

test("Get the ship placed on the board with a starting position of 2", () => {
    const gameBoard = new GameBoard(10);
    const shipLength = 3;

    gameBoard.placeShip(shipLength, 2);
    expect(gameBoard.board[2]).toBe("3")
    expect(gameBoard.board[3]).toBe("3")
    expect(gameBoard.board[4]).toBe("3")
})

test("Get the hit confirmation when hitting the ship at position 3", () => {
    const gameBoard = new GameBoard(4);
    const ship = new Ship("Submarine", 3);
    const shipLength = ship.length;

    gameBoard.placeShip(shipLength, 2);
    gameBoard.attackShip(3, ship, true);
    expect(gameBoard.board[3]).toBe("H")
})

test("Get the missing hit when attacking the ship at position 2", () => {
    const gameBoard = new GameBoard(4);
    const ship = new Ship("Destroyer", 2);
    const shipLength = ship.length;

    gameBoard.placeShip(shipLength, 2);
    gameBoard.attackShip(2, ship, false);
    expect(gameBoard.board[2]).toBe("M")
})
