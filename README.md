# Othello Game

A fully-featured web-based Othello (Reversi) game with AI opponents of varying difficulty levels. Built with pure HTML, CSS, and vanilla JavaScript for optimal performance and compatibility.

## 🎮 Features

### Core Gameplay
- **Complete Othello Implementation**: All standard Othello rules implemented correctly
- **Single-Player vs AI**: Play against computer opponents with three difficulty levels
- **Real-time Score Tracking**: Live score updates and current player indication
- **Valid Move Highlighting**: Visual indicators show all possible moves
- **Smooth Animations**: Piece flipping animations and visual feedback

### AI Opponents
- **Easy AI**: Random move selection from valid moves
- **Medium AI**: Strategic gameplay prioritizing corners, edges, and safe moves
- **Hard AI**: Advanced minimax algorithm with alpha-beta pruning and position evaluation

### User Experience
- **Mobile-Responsive Design**: Optimized for both desktop and mobile devices
- **Touch-Friendly Interface**: Minimum 44px touch targets for mobile usability
- **Intuitive Controls**: Click/tap to make moves, easy difficulty selection
- **Visual Feedback**: Clear game state indicators and move validation
- **Keyboard Shortcuts**: Quick access to game functions (N for new game, R for restart, 1-3 for difficulty)

## 🚀 Getting Started

### Quick Start
1. Clone or download the project files
2. Open `index.html` in any modern web browser
3. Select your preferred difficulty level
4. Start playing immediately!

### No Installation Required
- Pure web technologies (HTML5, CSS3, JavaScript ES6+)
- No external dependencies or frameworks
- Works offline once loaded
- Compatible with all modern browsers

## 📱 Device Compatibility

### Desktop
- **Chrome, Firefox, Safari, Edge**: Full compatibility
- **Screen Sizes**: Optimized for 1920px down to 992px
- **Input Methods**: Mouse and keyboard support

### Mobile & Tablet
- **iOS Safari, Android Chrome**: Fully tested and optimized
- **Screen Sizes**: Responsive design from 320px to 768px
- **Touch Support**: Native touch events with proper feedback
- **Orientation**: Both portrait and landscape modes supported

## 🎯 How to Play

### Basic Rules
1. **Objective**: Have the most pieces of your color when the board is full
2. **Gameplay**: Place pieces to "sandwich" opponent pieces between your pieces
3. **Flipping**: All opponent pieces between your new piece and existing pieces flip to your color
4. **Turns**: Players alternate turns; if no valid moves available, turn passes to opponent
5. **End Game**: Game ends when neither player can make a valid move

### Controls
- **Make Move**: Click/tap on highlighted valid move positions
- **New Game**: Click "New Game" button or press Ctrl+N
- **Restart**: Click "Restart" button or press Ctrl+R
- **Change Difficulty**: Click difficulty buttons or press 1, 2, or 3

## 🤖 AI Difficulty Levels

### Easy AI
- **Strategy**: Random move selection
- **Best For**: Beginners learning the game
- **Behavior**: Unpredictable but not strategic

### Medium AI
- **Strategy**: Rule-based strategic play
- **Priorities**: 
  1. Corners (highest value)
  2. Edges (medium value)
  3. Safe moves (avoid squares adjacent to empty corners)
  4. Maximum piece capture
- **Best For**: Intermediate players

### Hard AI
- **Strategy**: Minimax algorithm with alpha-beta pruning
- **Features**:
  - 5-move lookahead depth
  - Position evaluation function
  - Corner and edge weighting
  - Mobility consideration
  - Optimized performance
- **Best For**: Advanced players seeking a challenge

## 🏗️ Technical Architecture

### Project Structure
```
othello/
├── index.html          # Main game page
├── css/
│   ├── styles.css      # Main stylesheet
│   └── responsive.css  # Mobile responsive styles
├── js/
│   ├── game.js         # Core game logic
│   ├── board.js        # Board management
│   ├── ai.js           # AI implementations
│   └── ui.js           # User interface handling
├── PLAN.md            # Development planning document
└── README.md          # This file
```

### Code Organization
- **Modular Design**: Separate modules for different concerns
- **Clean Architecture**: Clear separation between game logic, UI, and AI
- **Event-Driven**: Responsive to user interactions and game state changes
- **Performance Optimized**: Efficient algorithms and minimal DOM manipulation

### Key Classes
- **`OthelloGame`**: Main game controller and rule engine
- **`OthelloBoard`**: Board state management and rendering
- **`OthelloAI`**: AI opponent implementations
- **`OthelloUI`**: User interface and interaction handling

## 🎨 Design Features

### Visual Design
- **Modern UI**: Clean, professional appearance with gradient backgrounds
- **Color Scheme**: Blue theme with green game board for optimal contrast
- **Typography**: Clear, readable fonts with proper hierarchy
- **Animations**: Smooth piece flipping and hover effects

### Responsive Design
- **Mobile-First**: Designed primarily for mobile, enhanced for desktop
- **Flexible Layout**: CSS Grid and Flexbox for adaptive layouts
- **Touch Optimization**: Proper touch targets and gesture handling
- **Performance**: Optimized for smooth performance on all devices

## 🔧 Development

### Technologies Used
- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Advanced styling with Grid, Flexbox, and animations
- **JavaScript ES6+**: Modern JavaScript with classes and modules
- **No Dependencies**: Pure web technologies for maximum compatibility

### Performance Optimizations
- **Efficient Algorithms**: Optimized move validation and AI calculations
- **Minimal DOM Updates**: Batched updates for smooth animations
- **Memory Management**: Proper cleanup and resource management
- **Caching**: Strategic caching of calculated moves and board states

## 🧪 Testing

### Functionality Testing
- ✅ All Othello rules implemented correctly
- ✅ AI makes valid moves at all difficulty levels
- ✅ Game ends properly when no moves available
- ✅ Score calculation is accurate
- ✅ Move validation works correctly

### Compatibility Testing
- ✅ Chrome, Firefox, Safari, Edge browsers
- ✅ Android Chrome and iOS Safari
- ✅ Screen sizes from 320px to 1920px
- ✅ Touch and mouse input methods
- ✅ Portrait and landscape orientations

### User Experience Testing
- ✅ Intuitive gameplay flow
- ✅ Clear visual feedback
- ✅ Appropriate AI difficulty progression
- ✅ Responsive performance on mobile devices

## 📈 Future Enhancements

While the current implementation is complete and fully functional, potential future enhancements could include:

- **Local Storage**: Save high scores and game preferences
- **Move History**: Undo functionality and move replay
- **Sound Effects**: Audio feedback for moves and game events
- **Visual Themes**: Multiple color schemes and board designs
- **Tutorial Mode**: Interactive tutorial for new players
- **Statistics**: Game statistics and performance tracking
- **Online Multiplayer**: Network play capabilities

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.

---

**Enjoy playing Othello!** 🎉

*Built with ❤️ using pure web technologies*