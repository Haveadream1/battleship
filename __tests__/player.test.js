import GameBoard from "../src/gameBoard";
import Player from "../src/player";

test("Get the player name to be Yuna", () => {
    const player = new Player("Yuna", NaN, NaN);
    expect(player.name).toBe("Yuna");
})

test("Get the player type to be computer", () => {
    const player = new Player(NaN, "Computer", NaN);
    expect(player.type).toBe("Computer");
})

test("Get the player board to be of size 16", () => {
    const gameBoard = new GameBoard(4);
    const player = new Player("Player1", "Player", gameBoard.board);
    expect(player.board.length).toBe(16)
})