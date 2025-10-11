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
    expect(player.gameBoard.length).toBe(16);
})

test("Get the boolean to be true to report end game", () => {
    const ships = [
        {name: 'Carrier', length: 6, hits: 6, isSunk: true},
        {name: 'Battleship', length: 5, hits: 5, isSunk: true}
    ]
    const player = new Player("Player1", "Player", NaN, ships);
    expect(player.reportEndGame()).toBe(true);
})