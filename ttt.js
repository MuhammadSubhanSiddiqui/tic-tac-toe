let boxes = document.querySelectorAll('.box');
let resetButton = document.querySelector('#reset');
let newGameButton = document.querySelector('#new-btn');
let msgContainer = document.querySelector('.msg-container');
let msg = document.querySelector('#msg');

let turn0 = true; // true for player 1, false for player 2

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

boxes.forEach((box, index) => {
  box.addEventListener('click', () => {
    console.log("Box was clicked");
    if (turn0){
      box.innerText = 'O';
      turn0 = false;
    }
    else {
      box.innerText = 'X';
      turn0 = true;
    }
    box.disabled = true;
    checkWin();
  });
});

const disabledBoxes = () => {
  boxes.forEach(box => {
    box.disabled = true;
  });
}

const showwinMessage = (winner) => {
  msg.innerText = `Player ${winner} wins!`;
  msgContainer.classList.remove("hide");
}

const checkWin = () => {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (boxes[a].innerText && boxes[a].innerText === boxes[b].innerText && boxes[a].innerText === boxes[c].innerText) {
      showwinMessage(boxes[a].innerText);
      disabledBoxes();
      return;
    }
  }
  if ([...boxes].every(box => box.innerText)) {
    msg.innerText = "It's a draw!";
    msgContainer.classList.remove("hide");
  }
}
const resetGame = () => {
  boxes.forEach(box => {
    box.innerText = '';
    box.disabled = false;
  });
  msgContainer.classList.add("hide");
  turn0 = true; // Reset to player 1's turn
}
