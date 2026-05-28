const boardElem = document.querySelector('.board');
const statusElem = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const cells = document.querySelectorAll('.cell');

let currentPlayer = 'X';
let gameState = ['','','','','','','','',''];
let gameActive = true;

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function handleCellClick(e) {
    const cell = e.target;
    const index = cell.getAttribute('data-index');

    if (gameState[index] !== '' || !gameActive || currentPlayer === 'O') return;

    makeMove(index);

    if (gameActive) {
        setTimeout(computerMove, 500);
    }
}

function makeMove(index) {
    gameState[index] = currentPlayer;
    cells[index].innerText = currentPlayer;
    cells[index].classList.add(currentPlayer.toLowerCase());
    
    checkResult();
    
    if (gameActive) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusElem.innerText = `Player ${currentPlayer}'s Turn`;
    }
}

function computerMove() {
    if (!gameActive) return;

    const availableMoves = gameState.map((val, idx) => val === '' ? idx : null).filter(val => val !== null);
    if (availableMoves.length === 0) return;

    const randomIndex = availableMoves[Math.floor(Math.random() * availableMoves.length)];
    makeMove(randomIndex);
}

function checkResult() {
    let roundWon = false;

    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusElem.innerText = `Player ${currentPlayer} Wins!`;
        gameActive = false;
        return;
    }

    if (!gameState.includes('')) {
        statusElem.innerText = "It's a Draw!";
        gameActive = false;
        return;
    }
}

function resetGame() {
    currentPlayer = 'X';
    gameState = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    statusElem.innerText = "Player X's Turn";
    cells.forEach(cell => {
        cell.innerText = '';
        cell.classList.remove('x', 'o');
    });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);
