export function createBoard() {
  const random = Math.floor(Math.random() * 99);

  let tempBoard = [];
  for (let i = 0; i < 100; i++) {
    tempBoard.push(i);
  }

  tempBoard.splice(random, 1, "good");

  return tempBoard;
}
