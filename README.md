# Wordle

A daily word puzzle game built with React, TypeScript, and Vite.

## Features

- **Daily Mode**: Same puzzle for everyone each day
- **Practice Mode**: Unlimited random puzzles
- **Statistics**: Track your wins, streaks, and guess distribution
- **Share Results**: Copy emoji grid to clipboard
- **Keyboard Support**: Both on-screen and physical keyboard
- **Responsive Design**: Works on mobile and desktop

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Test

```bash
npm test
```

## Project Structure

```
src/
  core/          # Game logic and utilities
  components/    # React components
  assets/        # Word lists
  styles.css     # Global styles
  App.tsx        # Main app component
  main.tsx       # Entry point
```

## Game Rules

- Guess the 5-letter word in 6 attempts
- **Green**: Correct letter, correct position
- **Yellow**: Letter exists but in wrong position
- **Gray**: Letter not in the word

## Features Implemented

✅ Daily mode with deterministic word selection  
✅ Practice mode with random words  
✅ Correct duplicate letter handling  
✅ Statistics tracking (streaks, win rate, guess distribution)  
✅ Local storage persistence  
✅ Share functionality with emoji grid  
✅ Physical and on-screen keyboard support  
✅ Responsive design for mobile and desktop  
✅ Toast notifications  
✅ End game modals  

## Testing

Run unit tests:
```bash
npm test
```

The core `evaluateGuess` function is thoroughly tested with edge cases including duplicate letter handling.

## Deployment

The project is ready to deploy to any static hosting service:

- **Netlify**: Connect your repo, build command: `npm run build`, publish directory: `dist`
- **Vercel**: Connect your repo, framework preset: Vite
- **GitHub Pages**: Use GitHub Actions to build and deploy

## License

MIT
