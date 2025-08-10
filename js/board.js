/**
 * Board Management Module
 * Handles the game board state, rendering, and basic operations
 */

class OthelloBoard {
    constructor() {
        this.size = 8;
        this.board = this.initializeBoard();
        this.boardElement = null;
    }

    /**
     * Initialize the game board with starting position
     * 0 = empty, 1 = black, 2 = white
     */
    initializeBoard() {
        const board = Array(this.size).fill(null).map(() => Array(this.size).fill(0));
        
        // Set initial pieces (center 4 squares)
        const center = Math.floor(this.size / 2);
        board[center - 1][center - 1] = 2; // White
        board[center - 1][center] = 1;     // Black
        board[center][center - 1] = 1;     // Black
        board[center][center] = 2;         // White
        
        return board;
    }

    /**
     * Reset the board to initial state
     */
    reset() {
        this.board = this.initializeBoard();
        this.render();
    }

    /**
     * Get the current board state
     */
    getBoard() {
        return this.board.map(row => [...row]); // Return a copy
    }

    /**
     * Set a piece on the board
     */
    setPiece(row, col, player) {
        if (this.isValidPosition(row, col)) {
            this.board[row][col] = player;
            return true;
        }
        return false;
    }

    /**
     * Get piece at position
     */
    getPiece(row, col) {
        if (this.isValidPosition(row, col)) {
            return this.board[row][col];
        }
        return null;
    }

    /**
     * Check if position is valid (within board bounds)
     */
    isValidPosition(row, col) {
        return row >= 0 && row < this.size && col >= 0 && col < this.size;
    }

    /**
     * Check if position is empty
     */
    isEmpty(row, col) {
        return this.isValidPosition(row, col) && this.board[row][col] === 0;
    }

    /**
     * Count pieces for each player
     */
    countPieces() {
        let black = 0, white = 0;
        
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                if (this.board[row][col] === 1) black++;
                else if (this.board[row][col] === 2) white++;
            }
        }
        
        return { black, white };
    }

    /**
     * Get all empty positions
     */
    getEmptyPositions() {
        const empty = [];
        
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                if (this.board[row][col] === 0) {
                    empty.push({ row, col });
                }
            }
        }
        
        return empty;
    }

    /**
     * Create the HTML board structure
     */
    createBoardHTML() {
        const boardElement = document.getElementById('game-board');
        if (!boardElement) return null;

        boardElement.innerHTML = '';
        
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                const cell = document.createElement('div');
                cell.className = 'board-cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                
                // Add click event listener
                cell.addEventListener('click', (e) => {
                    const row = parseInt(e.currentTarget.dataset.row);
                    const col = parseInt(e.currentTarget.dataset.col);
                    console.log(`Cell clicked: row=${row}, col=${col}`);
                    this.handleCellClick(row, col);
                });
                
                boardElement.appendChild(cell);
            }
        }
        
        this.boardElement = boardElement;
        return boardElement;
    }

    /**
     * Handle cell click events
     */
    handleCellClick(row, col) {
        // This will be overridden by the game controller
        if (window.game && typeof window.game.handleMove === 'function') {
            window.game.handleMove(row, col);
        }
    }

    /**
     * Render the current board state
     */
    render() {
        if (!this.boardElement) {
            this.createBoardHTML();
        }

        const cells = this.boardElement.querySelectorAll('.board-cell');
        
        cells.forEach((cell, index) => {
            const row = Math.floor(index / this.size);
            const col = index % this.size;
            const piece = this.board[row][col];
            
            // Clear existing pieces and classes
            cell.innerHTML = '';
            cell.classList.remove('valid-move');
            
            // Add piece if present
            if (piece !== 0) {
                const pieceElement = document.createElement('span');
                pieceElement.className = `piece ${piece === 1 ? 'black-piece' : 'white-piece'}`;
                cell.appendChild(pieceElement);
            }
        });
    }

    /**
     * Highlight valid moves
     */
    highlightValidMoves(validMoves) {
        // Clear existing highlights
        const cells = this.boardElement.querySelectorAll('.board-cell');
        cells.forEach(cell => cell.classList.remove('valid-move'));
        
        // Add highlights for valid moves
        validMoves.forEach(({ row, col }) => {
            const cellIndex = row * this.size + col;
            const cell = cells[cellIndex];
            if (cell) {
                cell.classList.add('valid-move');
            }
        });
    }

    /**
     * Animate piece flipping
     */
    animateFlip(positions) {
        positions.forEach(({ row, col }) => {
            const cellIndex = row * this.size + col;
            const cell = this.boardElement.children[cellIndex];
            const piece = cell.querySelector('.piece');
            
            if (piece) {
                piece.classList.add('flipping');
                
                // Remove animation class after animation completes
                setTimeout(() => {
                    piece.classList.remove('flipping');
                }, 600);
            }
        });
    }

    /**
     * Show thinking indicator
     */
    showThinking(show = true) {
        if (this.boardElement) {
            if (show) {
                this.boardElement.classList.add('thinking');
            } else {
                this.boardElement.classList.remove('thinking');
            }
        }
    }

    /**
     * Disable/enable board interaction
     */
    setInteractive(interactive = true) {
        if (this.boardElement) {
            if (interactive) {
                this.boardElement.classList.remove('disabled');
            } else {
                this.boardElement.classList.add('disabled');
            }
        }
    }

    /**
     * Get board state as string (for debugging)
     */
    toString() {
        return this.board.map(row => 
            row.map(cell => {
                switch(cell) {
                    case 0: return '.';
                    case 1: return 'B';
                    case 2: return 'W';
                    default: return '?';
                }
            }).join(' ')
        ).join('\n');
    }
}

// Export for use in other modules
window.OthelloBoard = OthelloBoard;