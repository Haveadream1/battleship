import GameBoard from "../src/gameBoard.js";
import { Ship } from "../src/ship.js";

test("Get the lenght of the board to be 100", () => {
    const gameBoard = new GameBoard(10);
    expect(gameBoard.board.length).toBe(100);
})

test("Get the ship placed on the board with a starting position of 2", () => {
    const gameBoard = new GameBoard(4);
    const ship = new Ship(3);

    gameBoard.placeShip(parseInt(ship.length), 2);
    expect(gameBoard.board[2]).toBe("3")
    expect(gameBoard.board[3]).toBe("3")
    expect(gameBoard.board[4]).toBe("3")
})

test("Get the hit confirmation when hitting the ship at position 3", () => {
    const gameBoard = new GameBoard(4);
    const ship = new Ship(2);

    gameBoard.placeShip(parseInt(ship.length), 2);
    gameBoard.receiveAttack(3, ship);
    expect(gameBoard.board[3]).toBe("H")
})

test("Get the missing hit when attacking the ship at position 2", () => {
    const gameBoard = new GameBoard(4);
    const ship = new Ship(2);

    gameBoard.placeShip(parseInt(ship.length), 2);
    gameBoard.receiveAttack(5, ship);
    expect(gameBoard.board[5]).toBe("M")
})

test("Get false when a ship is still not hit", () => {
    const gameBoard = new GameBoard(4);
    const ship = new Ship(2);

    gameBoard.placeShip(parseInt(ship.length), 2);
    expect(gameBoard.reportEndGame()).toBe(false);
})

test("Get true when all ships are sunk", () => {
    const gameBoard = new GameBoard(4);
    const ship = new Ship(2);

    gameBoard.placeShip(parseInt(ship.length), 2);
    gameBoard.receiveAttack(2, ship);
    gameBoard.receiveAttack(3, ship);

    expect(gameBoard.reportEndGame()).toBe(true);
})
