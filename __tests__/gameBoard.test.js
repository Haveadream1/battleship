import GameBoard from "../src/gameBoard.js";

test("Get the lenght of the board to the 100", () => {
    const gameBoard = new GameBoard(10);
    expect(gameBoard.board.length).toBe(100);
})
