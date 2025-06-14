import GameBoard from "../src/gameBoard.js";

test("Get the lenght of the board to be 100", () => {
    const gameBoard = new GameBoard(10);
    expect(gameBoard.board.length).toBe(100);
})
