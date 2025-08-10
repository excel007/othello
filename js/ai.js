/**
 * AI Implementation Module
 * Contains Easy, Medium, and Hard AI opponents for Othello
 */

class OthelloAI {
    constructor() {
        this.maxDepth = {
            easy: 1,
            medium: 3,
            hard: 5
        };
        
        // Position weights for strategic play
        this.positionWeights = [
            [100, -20,  10,   5,   5,  10, -20, 100],
            [-20, -50,  -2,  -2,  -2,  -2, -50, -20],
            [ 10,  -2,  -1,  -1,  -1,  -1,  -2,  10],
            [  5,  -2,  -1,  -1,  -1,  -1,  -2,   5],
            [  5,  -2,  -1,  -1,  -1,  -1,  -2,   5],
            [ 10,  -2,  -1,  -1,  -1,  -1,  -2,  10],
            [-20, -50,  -2,  -2,  -2,  -2, -50, -20],
            [100, -20,  10,   5,   5,  10, -20, 100]
        ];
    }

    /**
     * Get AI move based on difficulty level
     */
    getMove(board, difficulty = 'medium') {
        const validMoves = this.getValidMoves(board, 2); // AI is player 2
        
        if (validMoves.length === 0) {
            return null;
        }

        switch (difficulty) {
            case 'easy':
                return this.getRandomMove(validMoves);
            case 'medium':
                return this.getStrategicMove(board, validMoves);
            case 'hard':
                return this.getMinimaxMove(board, validMoves);
            default:
                return this.getStrategicMove(board, validMoves);
        }
    }

    /**
     * Easy AI: Random move selection
     */
    getRandomMove(validMoves) {
        const randomIndex = Math.floor(Math.random() * validMoves.length);
        return validMoves[randomIndex];
    }

    /**
     * Medium AI: Strategic move selection
     */
    getStrategicMove(board, validMoves) {
        // Priority order: Corners > Edges > Safe moves > Others
        const corners = [];
        const edges = [];
        const safe = [];
        const others = [];

        for (const move of validMoves) {
            const { row, col } = move;
            const category = this.categorizeMove(row, col, board);
            
            switch (category) {
                case 'corner':
                    corners.push(move);
                    break;
                case 'edge':
                    edges.push(move);
                    break;
                case 'safe':
                    safe.push(move);
                    break;
                default:
                    others.push(move);
            }
        }

        // Choose from highest priority category
        if (corners.length > 0) {
            return this.getBestMoveFromList(board, corners);
        } else if (edges.length > 0) {
            return this.getBestMoveFromList(board, edges);
        } else if (safe.length > 0) {
            return this.getBestMoveFromList(board, safe);
        } else {
            return this.getBestMoveFromList(board, others);
        }
    }

    /**
     * Hard AI: Minimax algorithm with alpha-beta pruning
     */
    getMinimaxMove(board, validMoves) {
        let bestMove = null;
        let bestScore = -Infinity;
        const depth = this.maxDepth.hard;

        for (const move of validMoves) {
            const newBoard = this.makeMove(board, move.row, move.col, 2);
            const score = this.minimax(newBoard, depth - 1, false, -Infinity, Infinity);
            
            if (score > bestScore) {
                bestScore = score;
                bestMove = move;
            }
        }

        return bestMove || validMoves[0];
    }

    /**
     * Minimax algorithm with alpha-beta pruning
     */
    minimax(board, depth, maximizingPlayer, alpha, beta) {
        if (depth === 0) {
            return this.evaluateBoard(board);
        }

        const player = maximizingPlayer ? 2 : 1;
        const validMoves = this.getValidMoves(board, player);

        if (validMoves.length === 0) {
            // No moves available, check if opponent can move
            const opponentMoves = this.getValidMoves(board, maximizingPlayer ? 1 : 2);
            if (opponentMoves.length === 0) {
                // Game over, return final evaluation
                return this.evaluateBoard(board) * 1000; // Amplify end-game score
            } else {
                // Pass turn to opponent
                return this.minimax(board, depth - 1, !maximizingPlayer, alpha, beta);
            }
        }

        if (maximizingPlayer) {
            let maxEval = -Infinity;
            for (const move of validMoves) {
                const newBoard = this.makeMove(board, move.row, move.col, player);
                const evaluation = this.minimax(newBoard, depth - 1, false, alpha, beta);
                maxEval = Math.max(maxEval, evaluation);
                alpha = Math.max(alpha, evaluation);
                if (beta <= alpha) break; // Alpha-beta pruning
            }
            return maxEval;
        } else {
            let minEval = Infinity;
            for (const move of validMoves) {
                const newBoard = this.makeMove(board, move.row, move.col, player);
                const evaluation = this.minimax(newBoard, depth - 1, true, alpha, beta);
                minEval = Math.min(minEval, evaluation);
                beta = Math.min(beta, evaluation);
                if (beta <= alpha) break; // Alpha-beta pruning
            }
            return minEval;
        }
    }

    /**
     * Evaluate board position for AI (player 2)
     */
    evaluateBoard(board) {
        let score = 0;
        let aiPieces = 0;
        let humanPieces = 0;

        // Count pieces and apply position weights
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = board[row][col];
                const weight = this.positionWeights[row][col];

                if (piece === 2) { // AI piece
                    aiPieces++;
                    score += weight;
                } else if (piece === 1) { // Human piece
                    humanPieces++;
                    score -= weight;
                }
            }
        }

        // Mobility bonus (number of valid moves)
        const aiMobility = this.getValidMoves(board, 2).length;
        const humanMobility = this.getValidMoves(board, 1).length;
        score += (aiMobility - humanMobility) * 5;

        // Corner bonus
        const corners = [[0,0], [0,7], [7,0], [7,7]];
        for (const [row, col] of corners) {
            if (board[row][col] === 2) score += 25;
            else if (board[row][col] === 1) score -= 25;
        }

        // Edge bonus
        const edges = this.getEdgePositions();
        for (const [row, col] of edges) {
            if (board[row][col] === 2) score += 5;
            else if (board[row][col] === 1) score -= 5;
        }

        return score;
    }

    /**
     * Categorize a move for strategic AI
     */
    categorizeMove(row, col, board) {
        // Check if it's a corner
        if ((row === 0 || row === 7) && (col === 0 || col === 7)) {
            return 'corner';
        }

        // Check if it's an edge
        if (row === 0 || row === 7 || col === 0 || col === 7) {
            return 'edge';
        }

        // Check if it's adjacent to an empty corner (dangerous)
        if (this.isAdjacentToEmptyCorner(row, col, board)) {
            return 'dangerous';
        }

        return 'safe';
    }

    /**
     * Check if position is adjacent to an empty corner
     */
    isAdjacentToEmptyCorner(row, col, board) {
        const corners = [
            { corner: [0, 0], adjacent: [[0, 1], [1, 0], [1, 1]] },
            { corner: [0, 7], adjacent: [[0, 6], [1, 6], [1, 7]] },
            { corner: [7, 0], adjacent: [[6, 0], [6, 1], [7, 1]] },
            { corner: [7, 7], adjacent: [[6, 6], [6, 7], [7, 6]] }
        ];

        for (const { corner, adjacent } of corners) {
            const [cornerRow, cornerCol] = corner;
            
            // If corner is empty and current position is adjacent to it
            if (board[cornerRow][cornerCol] === 0) {
                for (const [adjRow, adjCol] of adjacent) {
                    if (row === adjRow && col === adjCol) {
                        return true;
                    }
                }
            }
        }

        return false;
    }

    /**
     * Get best move from a list based on piece count gained
     */
    getBestMoveFromList(board, moves) {
        let bestMove = moves[0];
        let maxFlipped = 0;

        for (const move of moves) {
            const flipped = this.getFlippedPieces(board, move.row, move.col, 2);
            if (flipped.length > maxFlipped) {
                maxFlipped = flipped.length;
                bestMove = move;
            }
        }

        return bestMove;
    }

    /**
     * Get all valid moves for a player
     */
    getValidMoves(board, player) {
        const validMoves = [];

        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                if (board[row][col] === 0 && this.isValidMove(board, row, col, player)) {
                    validMoves.push({ row, col });
                }
            }
        }

        return validMoves;
    }

    /**
     * Check if a move is valid
     */
    isValidMove(board, row, col, player) {
        if (board[row][col] !== 0) return false;
        return this.getFlippedPieces(board, row, col, player).length > 0;
    }

    /**
     * Get pieces that would be flipped by a move
     */
    getFlippedPieces(board, row, col, player) {
        const directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1],           [0, 1],
            [1, -1],  [1, 0],  [1, 1]
        ];

        const flipped = [];
        const opponent = player === 1 ? 2 : 1;

        for (const [dr, dc] of directions) {
            const lineFlipped = [];
            let r = row + dr;
            let c = col + dc;

            while (r >= 0 && r < 8 && c >= 0 && c < 8 && board[r][c] === opponent) {
                lineFlipped.push({ row: r, col: c });
                r += dr;
                c += dc;
            }

            if (lineFlipped.length > 0 && 
                r >= 0 && r < 8 && c >= 0 && c < 8 && 
                board[r][c] === player) {
                flipped.push(...lineFlipped);
            }
        }

        return flipped;
    }

    /**
     * Make a move on a board copy
     */
    makeMove(board, row, col, player) {
        const newBoard = board.map(row => [...row]);
        newBoard[row][col] = player;

        const flipped = this.getFlippedPieces(board, row, col, player);
        for (const { row: r, col: c } of flipped) {
            newBoard[r][c] = player;
        }

        return newBoard;
    }

    /**
     * Get edge positions (excluding corners)
     */
    getEdgePositions() {
        const edges = [];
        
        // Top and bottom edges
        for (let col = 1; col < 7; col++) {
            edges.push([0, col], [7, col]);
        }
        
        // Left and right edges
        for (let row = 1; row < 7; row++) {
            edges.push([row, 0], [row, 7]);
        }
        
        return edges;
    }

    /**
     * Get difficulty description
     */
    getDifficultyDescription(difficulty) {
        const descriptions = {
            easy: 'Makes random valid moves',
            medium: 'Uses basic strategy (corners and edges)',
            hard: 'Uses advanced minimax algorithm'
        };
        
        return descriptions[difficulty] || descriptions.medium;
    }
}

// Export for use in other modules
window.OthelloAI = OthelloAI;