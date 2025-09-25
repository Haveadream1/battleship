import GameBoard from "../src/gameBoard.js";

test("Get the lenght of the board to be 100", () => {
    const gameBoard = new GameBoard(10);
    expect(gameBoard.board.length).toBe(100);
})

test("Get the ship placed on the board with a starting position of 2", () => {
    const gameBoard = new GameBoard(4);
    gameBoard.placeShip(3, 2);
    expect(gameBoard.board[2]).toBe("3")
    expect(gameBoard.board[3]).toBe("3")
    expect(gameBoard.board[4]).toBe("3")
})