const BOARD_SIZE = 15;
let board = [];
let currentPlayer = 1; // 1 for Black, 2 for White
let isGameOver = false;
let lastMove = null;

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');

function initGame() {
    boardElement.innerHTML = '';
    board = [];
    currentPlayer = 1; // Black always starts
    isGameOver = false;
    lastMove = null;
    
    updateStatus();
    boardElement.className = 'board black-turn';

    for (let r = 0; r < BOARD_SIZE; r++) {
        let row = [];
        for (let c = 0; c < BOARD_SIZE; c++) {
            row.push(0); // 0 means empty
            
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = r;
            cell.dataset.col = c;
            
            cell.addEventListener('click', () => handleCellClick(r, c));
            boardElement.appendChild(cell);
        }
        board.push(row);
    }
}

function handleCellClick(r, c) {
    if (isGameOver || board[r][c] !== 0) return;

    // Place piece conceptually
    board[r][c] = currentPlayer;
    
    // UI update
    const cellElement = document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
    cellElement.classList.add('has-piece');
    
    const piece = document.createElement('div');
    piece.classList.add('piece');
    piece.classList.add(currentPlayer === 1 ? 'black' : 'white');
    
    // Manage last-move indicator
    if (lastMove) {
        const prevPiece = document.querySelector('.piece.last-move');
        if (prevPiece) prevPiece.classList.remove('last-move');
    }
    piece.classList.add('last-move');
    lastMove = {r, c};
    
    cellElement.appendChild(piece);

    // Check Win
    if (checkWin(r, c, currentPlayer)) {
        isGameOver = true;
        const winner = currentPlayer === 1 ? '黑子' : '白子';
        statusElement.innerHTML = `遊戲結束！<span class="player-turn ${currentPlayer === 1 ? 'black' : 'white'}">${winner} 獲勝！ 🎉</span>`;
        // Remove turn indicator class so hover effects stop
        boardElement.className = 'board';
        return;
    }

    // Next turn
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    boardElement.className = `board ${currentPlayer === 1 ? 'black-turn' : 'white-turn'}`;
    updateStatus();
}

function updateStatus() {
    if (isGameOver) return;
    const playerText = currentPlayer === 1 ? '黑子' : '白子';
    const playerClass = currentPlayer === 1 ? 'black' : 'white';
    statusElement.innerHTML = `目前輪到：<span class="player-turn ${playerClass}">${playerText}</span>`;
}

function checkWin(r, c, player) {
    // 4 directions: Horizontal, Vertical, Diagonal 1 (\), Diagonal 2 (/)
    const directions = [
        [0, 1],  // Horizontal (Right/Left)
        [1, 0],  // Vertical (Down/Up)
        [1, 1],  // Main Diagonal (Down-Right / Up-Left)
        [1, -1]  // Anti-Diagonal (Down-Left / Up-Right)
    ];

    for (let dir of directions) {
        let count = 1;
        
        // Count in the positive direction
        let nr = r + dir[0];
        let nc = c + dir[1];
        while (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && board[nr][nc] === player) {
            count++;
            nr += dir[0];
            nc += dir[1];
        }

        // Count in the negative direction
        nr = r - dir[0];
        nc = c - dir[1];
        while (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && board[nr][nc] === player) {
            count++;
            nr -= dir[0];
            nc -= dir[1];
        }

        if (count >= 5) {
            return true;
        }
    }
    
    return false;
}

// Attach event listeners to permanent DOM elements
restartBtn.addEventListener('click', initGame);

// Initial start
initGame();
