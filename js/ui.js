/**
 * User Interface Module
 * Handles UI interactions, event listeners, and user experience
 */

class OthelloUI {
    constructor() {
        this.game = null;
        this.selectedDifficulty = 'medium';
        this.isInitialized = false;
    }

    /**
     * Initialize UI components and event listeners
     */
    init(game) {
        this.game = game;
        this.setupEventListeners();
        this.updateDifficultySelection();
        this.isInitialized = true;
        console.log('UI initialized');
    }

    /**
     * Set up all event listeners
     */
    setupEventListeners() {
        // Difficulty selection buttons
        const difficultyButtons = document.querySelectorAll('.difficulty-btn');
        difficultyButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleDifficultySelection(e.target.dataset.difficulty);
            });
        });

        // Game control buttons
        const newGameBtn = document.getElementById('new-game-btn');
        if (newGameBtn) {
            newGameBtn.addEventListener('click', () => {
                this.handleNewGame();
            });
        }

        const restartBtn = document.getElementById('restart-btn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                this.handleRestart();
            });
        }

        // Game over modal
        const playAgainBtn = document.getElementById('play-again-btn');
        if (playAgainBtn) {
            playAgainBtn.addEventListener('click', () => {
                this.handlePlayAgain();
            });
        }

        // Modal close on background click
        const modal = document.getElementById('game-over-modal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.game.hideGameOverModal();
                }
            });
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });

        // Prevent context menu on game board (for mobile)
        const gameBoard = document.getElementById('game-board');
        if (gameBoard) {
            gameBoard.addEventListener('contextmenu', (e) => {
                e.preventDefault();
            });
        }

        // Handle window resize for responsive adjustments
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Handle visibility change (pause/resume)
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });
    }

    /**
     * Handle difficulty selection
     */
    handleDifficultySelection(difficulty) {
        this.selectedDifficulty = difficulty;
        this.updateDifficultySelection();
        
        // Auto-start new game when difficulty is selected
        if (this.game && this.game.gameState === 'setup') {
            setTimeout(() => {
                this.handleNewGame();
            }, 300);
        }
    }

    /**
     * Update difficulty button states
     */
    updateDifficultySelection() {
        const difficultyButtons = document.querySelectorAll('.difficulty-btn');
        difficultyButtons.forEach(btn => {
            if (btn.dataset.difficulty === this.selectedDifficulty) {
                btn.classList.add('selected');
            } else {
                btn.classList.remove('selected');
            }
        });
    }

    /**
     * Handle new game button
     */
    handleNewGame() {
        if (this.game) {
            this.game.startNewGame(this.selectedDifficulty);
            this.showGameStartFeedback();
        }
    }

    /**
     * Handle restart button
     */
    handleRestart() {
        if (this.game && this.game.gameState !== 'setup') {
            if (confirm('Are you sure you want to restart the current game?')) {
                this.game.startNewGame(this.selectedDifficulty);
                this.showGameStartFeedback();
            }
        }
    }

    /**
     * Handle play again button
     */
    handlePlayAgain() {
        if (this.game) {
            this.game.hideGameOverModal();
            this.game.startNewGame(this.selectedDifficulty);
            this.showGameStartFeedback();
        }
    }

    /**
     * Show feedback when game starts
     */
    showGameStartFeedback() {
        const statusElement = document.getElementById('status-message');
        if (statusElement) {
            statusElement.style.animation = 'none';
            setTimeout(() => {
                statusElement.style.animation = 'pulse 0.5s ease-in-out';
            }, 10);
        }

        // Brief highlight of the game board
        const gameBoard = document.getElementById('game-board');
        if (gameBoard) {
            gameBoard.style.transform = 'scale(1.02)';
            setTimeout(() => {
                gameBoard.style.transform = 'scale(1)';
            }, 200);
        }
    }

    /**
     * Handle keyboard shortcuts
     */
    handleKeyboardShortcuts(e) {
        // Prevent shortcuts during AI thinking
        if (this.game && this.game.currentPlayer === 2) {
            return;
        }

        switch (e.key.toLowerCase()) {
            case 'n':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    this.handleNewGame();
                }
                break;
            case 'r':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    this.handleRestart();
                }
                break;
            case 'escape':
                const modal = document.getElementById('game-over-modal');
                if (modal && modal.style.display === 'flex') {
                    this.game.hideGameOverModal();
                }
                break;
            case '1':
                this.handleDifficultySelection('easy');
                break;
            case '2':
                this.handleDifficultySelection('medium');
                break;
            case '3':
                this.handleDifficultySelection('hard');
                break;
        }
    }

    /**
     * Handle window resize
     */
    handleResize() {
        // Debounce resize events
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.adjustLayoutForScreenSize();
        }, 250);
    }

    /**
     * Adjust layout based on screen size
     */
    adjustLayoutForScreenSize() {
        const gameContainer = document.querySelector('.game-container');
        const gameBoard = document.getElementById('game-board');
        
        if (!gameContainer || !gameBoard) return;

        const containerWidth = gameContainer.clientWidth;
        const containerHeight = window.innerHeight;

        // Adjust board size for very small screens
        if (containerWidth < 400 || containerHeight < 600) {
            gameBoard.style.maxWidth = '300px';
        } else if (containerWidth < 500) {
            gameBoard.style.maxWidth = '350px';
        } else {
            gameBoard.style.maxWidth = '';
        }
    }

    /**
     * Handle visibility change (tab switching, minimizing)
     */
    handleVisibilityChange() {
        if (document.hidden) {
            // Page is hidden - could pause timers here if needed
            console.log('Game paused (tab hidden)');
        } else {
            // Page is visible again
            console.log('Game resumed (tab visible)');
        }
    }

    /**
     * Show move hint animation
     */
    showMoveHint(row, col) {
        const gameBoard = document.getElementById('game-board');
        if (!gameBoard) return;

        const cellIndex = row * 8 + col;
        const cell = gameBoard.children[cellIndex];
        
        if (cell) {
            cell.classList.add('hint');
            setTimeout(() => {
                cell.classList.remove('hint');
            }, 1000);
        }
    }

    /**
     * Show toast notification
     */
    showToast(message, type = 'info', duration = 3000) {
        // Create toast element if it doesn't exist
        let toast = document.getElementById('toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast';
            toast.className = 'toast';
            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.className = `toast toast-${type} show`;

        // Auto-hide toast
        setTimeout(() => {
            toast.classList.remove('show');
        }, duration);
    }

    /**
     * Update game statistics display
     */
    updateStats(stats) {
        // This could be expanded to show more detailed statistics
        const { currentPlayer, gameState, difficulty, scores, validMoves, moveCount } = stats;
        
        // Update any stats display elements here
        console.log('Game Stats:', stats);
    }

    /**
     * Show loading state
     */
    showLoading(show = true) {
        const gameBoard = document.getElementById('game-board');
        if (gameBoard) {
            if (show) {
                gameBoard.classList.add('loading');
            } else {
                gameBoard.classList.remove('loading');
            }
        }
    }

    /**
     * Handle touch events for mobile
     */
    setupTouchHandlers() {
        const gameBoard = document.getElementById('game-board');
        if (!gameBoard) return;

        let touchStartTime = 0;
        let touchStartPos = { x: 0, y: 0 };

        gameBoard.addEventListener('touchstart', (e) => {
            touchStartTime = Date.now();
            const touch = e.touches[0];
            touchStartPos = { x: touch.clientX, y: touch.clientY };
        }, { passive: true });

        gameBoard.addEventListener('touchend', (e) => {
            const touchEndTime = Date.now();
            const touchDuration = touchEndTime - touchStartTime;
            
            // Only register as tap if it was quick and didn't move much
            if (touchDuration < 300) {
                const touch = e.changedTouches[0];
                const deltaX = Math.abs(touch.clientX - touchStartPos.x);
                const deltaY = Math.abs(touch.clientY - touchStartPos.y);
                
                if (deltaX < 10 && deltaY < 10) {
                    // This was a tap, let the click handler deal with it
                    return;
                }
            }
        }, { passive: true });
    }

    /**
     * Get current UI state
     */
    getState() {
        return {
            selectedDifficulty: this.selectedDifficulty,
            isInitialized: this.isInitialized
        };
    }

    /**
     * Cleanup UI resources
     */
    cleanup() {
        // Remove event listeners and clean up resources
        clearTimeout(this.resizeTimeout);
        
        // Remove toast if it exists
        const toast = document.getElementById('toast');
        if (toast) {
            toast.remove();
        }
    }
}

// Initialize UI when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait for game to be initialized first
    setTimeout(() => {
        if (window.game) {
            window.ui = new OthelloUI();
            window.ui.init(window.game);
            window.ui.setupTouchHandlers();
        }
    }, 100);
});

// Add CSS for toast notifications and animations
const additionalStyles = `
.toast {
    position: fixed;
    top: 20px;
    right: 20px;
    background: #333;
    color: white;
    padding: 12px 20px;
    border-radius: 6px;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    z-index: 1001;
    max-width: 300px;
}

.toast.show {
    transform: translateX(0);
}

.toast-success {
    background: #28a745;
}

.toast-error {
    background: #dc3545;
}

.toast-warning {
    background: #ffc107;
    color: #333;
}

.board-cell.hint {
    animation: hint-pulse 1s ease-in-out;
}

@keyframes hint-pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); background: #7fb069; }
}

@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
}

.loading {
    position: relative;
    pointer-events: none;
}

.loading::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
}
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Export for use in other modules
window.OthelloUI = OthelloUI;