/**
 * Core Game Logic Module
 * Handles Othello game rules, move validation, and game state management
 */

class OthelloGame {
    constructor() {
        this.board = new OthelloBoard();
        this.currentPlayer = 1; // 1 = black (human), 2 = white (AI)
        this.gameState = 'setup'; // 'setup', 'playing', 'finished'
        this.difficulty = 'medium';
        this.ai = null;
        this.moveHistory = [];
        this.validMoves = [];
        
        this.directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1],           [0, 1],
            [1, -1],  [1, 0],  [1, 1]
        ];
    }

    /**
     * Initialize the game
     */
    init() {
        this.board.createBoardHTML();
        this.board.render();
        this.updateUI();
        
        // Set up global reference for board click handling
        window.game = this;
    }

    /**
     * Start a new game with selected difficulty
     */
    startNewGame(difficulty = 'medium') {
        this.difficulty = difficulty;
        this.currentPlayer = 1; // Black (human) always starts
        this.gameState = 'playing';
        this.moveHistory = [];
        
        this.board.reset();
        this.calculateValidMoves();
        this.updateUI();
        
        // Initialize AI if not already done
        if (!this.ai && window.OthelloAI) {
            this.ai = new OthelloAI();
        }
        
        console.log(`New game started - Difficulty: ${difficulty}`);
    }

    /**
     * Handle player move
     */
    handleMove(row, col) {
        if (this.gameState !== 'playing' || this.currentPlayer !== 1) {
            return false;
        }

        if (this.isValidMove(row, col, this.currentPlayer)) {
            this.makeMove(row, col, this.currentPlayer);
            return true;
        }
        
        return false;
    }

    /**
     * Make a move on the board
     */
    makeMove(row, col, player) {
        if (!this.isValidMove(row, col, player)) {
            return false;
        }

        // Record move in history
        this.moveHistory.push({ row, col, player, timestamp: Date.now() });

        // Place the piece
        this.board.setPiece(row, col, player);

        // Find and flip pieces
        const flippedPieces = this.getFlippedPieces(row, col, player);
        flippedPieces.forEach(({ row: r, col: c }) => {
            this.board.setPiece(r, c, player);
        });

        // Animate the flips
        if (flippedPieces.length > 0) {
            this.board.animateFlip(flippedPieces);
        }

        // Update display
        this.board.render();
        this.updateUI();

        // Switch to next player
        this.switchPlayer();

        return true;
    }

    /**
     * Switch to the next player
     */
    switchPlayer() {
        const nextPlayer = this.currentPlayer === 1 ? 2 : 1;
        
        // Check if next player has valid moves
        const nextPlayerMoves = this.getValidMoves(nextPlayer);
        
        if (nextPlayerMoves.length > 0) {
            this.currentPlayer = nextPlayer;
            this.calculateValidMoves();
            this.updateUI();
            
            // If it's AI's turn, make AI move
            if (this.currentPlayer === 2 && this.ai) {
                setTimeout(() => this.makeAIMove(), 500);
            }
        } else {
            // Next player has no moves, check if current player can continue
            const currentPlayerMoves = this.getValidMoves(this.currentPlayer);
            
            if (currentPlayerMoves.length > 0) {
                // Current player continues
                this.calculateValidMoves();
                this.updateUI();
                
                if (this.currentPlayer === 2 && this.ai) {
                    setTimeout(() => this.makeAIMove(), 500);
                }
            } else {
                // No moves for either player - game over
                this.endGame();
            }
        }
    }

    /**
     * Make AI move
     */
    makeAIMove() {
        if (this.gameState !== 'playing' || this.currentPlayer !== 2 || !this.ai) {
            return;
        }

        this.board.showThinking(true);
        this.board.setInteractive(false);

        // Get AI move based on difficulty
        setTimeout(() => {
            const move = this.ai.getMove(this.board.getBoard(), this.difficulty);
            
            if (move) {
                this.makeMove(move.row, move.col, 2);
            }
            
            this.board.showThinking(false);
            this.board.setInteractive(true);
        }, Math.random() * 1000 + 500); // Random delay for realism
    }

    /**
     * Check if a move is valid
     */
    isValidMove(row, col, player) {
        if (!this.board.isEmpty(row, col)) {
            return false;
        }

        return this.getFlippedPieces(row, col, player).length > 0;
    }

    /**
     * Get all pieces that would be flipped by a move
     */
    getFlippedPieces(row, col, player) {
        const flipped = [];
        const opponent = player === 1 ? 2 : 1;

        for (const [dr, dc] of this.directions) {
            const lineFlipped = [];
            let r = row + dr;
            let c = col + dc;

            // Look for opponent pieces in this direction
            while (this.board.isValidPosition(r, c) && this.board.getPiece(r, c) === opponent) {
                lineFlipped.push({ row: r, col: c });
                r += dr;
                c += dc;
            }

            // If we found opponent pieces and ended with our piece, these can be flipped
            if (lineFlipped.length > 0 && 
                this.board.isValidPosition(r, c) && 
                this.board.getPiece(r, c) === player) {
                flipped.push(...lineFlipped);
            }
        }

        return flipped;
    }

    /**
     * Get all valid moves for a player
     */
    getValidMoves(player) {
        const validMoves = [];
        const emptyPositions = this.board.getEmptyPositions();

        for (const { row, col } of emptyPositions) {
            if (this.isValidMove(row, col, player)) {
                validMoves.push({ row, col });
            }
        }

        return validMoves;
    }

    /**
     * Calculate and store valid moves for current player
     */
    calculateValidMoves() {
        this.validMoves = this.getValidMoves(this.currentPlayer);
        this.board.highlightValidMoves(this.validMoves);
    }

    /**
     * End the game and show results
     */
    endGame() {
        this.gameState = 'finished';
        const { black, white } = this.board.countPieces();
        
        let result;
        if (black > white) {
            result = 'You Win!';
        } else if (white > black) {
            result = 'AI Wins!';
        } else {
            result = 'It\'s a Tie!';
        }

        this.showGameOverModal(result, black, white);
        this.updateUI();
    }

    /**
     * Show game over modal
     */
    showGameOverModal(result, blackScore, whiteScore) {
        const modal = document.getElementById('game-over-modal');
        const resultElement = document.getElementById('game-result');
        const scoreElement = document.getElementById('final-score');

        if (modal && resultElement && scoreElement) {
            resultElement.textContent = result;
            scoreElement.textContent = `Final Score - You: ${blackScore}, AI: ${whiteScore}`;
            modal.style.display = 'flex';
        }
    }

    /**
     * Hide game over modal
     */
    hideGameOverModal() {
        const modal = document.getElementById('game-over-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    /**
     * Update UI elements
     */
    updateUI() {
        this.updateScores();
        this.updateCurrentPlayer();
        this.updateStatus();
        this.updateButtons();
    }

    /**
     * Update score display
     */
    updateScores() {
        const { black, white } = this.board.countPieces();
        const blackScoreElement = document.getElementById('black-score');
        const whiteScoreElement = document.getElementById('white-score');

        if (blackScoreElement) blackScoreElement.textContent = black;
        if (whiteScoreElement) whiteScoreElement.textContent = white;
    }

    /**
     * Update current player indicator
     */
    updateCurrentPlayer() {
        const currentPlayerPiece = document.getElementById('current-player-piece');
        if (currentPlayerPiece) {
            currentPlayerPiece.className = `piece ${this.currentPlayer === 1 ? 'black-piece' : 'white-piece'}`;
        }
    }

    /**
     * Update status message
     */
    updateStatus() {
        const statusElement = document.getElementById('status-message');
        if (!statusElement) return;

        let message = '';
        
        switch (this.gameState) {
            case 'setup':
                message = 'Select difficulty to start playing';
                break;
            case 'playing':
                if (this.currentPlayer === 1) {
                    message = `Your turn - ${this.validMoves.length} moves available`;
                } else {
                    message = 'AI is thinking...';
                }
                break;
            case 'finished':
                message = 'Game Over';
                break;
        }

        statusElement.textContent = message;
    }

    /**
     * Update button states
     */
    updateButtons() {
        const newGameBtn = document.getElementById('new-game-btn');
        const restartBtn = document.getElementById('restart-btn');

        if (newGameBtn) {
            newGameBtn.disabled = false;
        }

        if (restartBtn) {
            restartBtn.disabled = this.gameState === 'setup';
        }
    }

    /**
     * Get game statistics
     */
    getGameStats() {
        const { black, white } = this.board.countPieces();
        return {
            currentPlayer: this.currentPlayer,
            gameState: this.gameState,
            difficulty: this.difficulty,
            scores: { black, white },
            validMoves: this.validMoves.length,
            moveCount: this.moveHistory.length
        };
    }

    /**
     * Reset game to initial state
     */
    reset() {
        this.gameState = 'setup';
        this.currentPlayer = 1;
        this.moveHistory = [];
        this.validMoves = [];
        this.board.reset();
        this.hideGameOverModal();
        this.updateUI();
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.game = new OthelloGame();
    window.game.init();
});