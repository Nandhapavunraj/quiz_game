# Quiz Master - Technical Interview Preparation 🎯

An interactive, visually stunning quiz game built with React to help you prepare for technical interviews. Features 3 progressive difficulty levels covering Computer Fundamentals, C/C++, Java, React.js, and common interview questions.

![Quiz Master](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?logo=tailwind-css)

## ✨ Features

### 🎮 Three Progressive Levels
- **Level 1 - Beginner**: 10 questions, 20s per question, 60% passing score
- **Level 2 - Intermediate**: 12 questions, 15s per question, 70% passing score
- **Level 3 - Advanced**: 15 questions, 10s per question, 80% passing score

### 🎨 Premium UI/UX
- **Dark cyberpunk theme** with neon gradients and glassmorphism effects
- **Smooth animations**:
  - ✅ Green glow effect for correct answers
  - ❌ Red shake animation for wrong answers
  - 🔓 Level unlock celebration animations
  - ⏱️ Color-coded timer with urgency indicators
- **Fully responsive** design for desktop, tablet, and mobile

### 📚 Quiz Domains
- Computer Fundamentals (OS, Networking, DBMS, OOP)
- C/C++ Programming (Syntax, Pointers, Memory, OOP)
- Java Programming (Collections, Exceptions, JVM, Multithreading)  
- React.js (Hooks, State, Props, Performance)
- Most Asked Interview Questions (Algorithms, Design Patterns, System Design)

### 🏆 Features
- **Real-time scoring** with animated counters
- **Timer per question** with visual countdown
- **Progress tracking** with mini question indicators
- **Domain-wise performance** breakdown
- **Level unlocking** system
- **Local leaderboard** (top 10 attempts)
- **Persistent progress** using localStorage
- **Instant feedback** with explanations after each question
- **Restart level** option

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd quiz-game
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

## 🎯 How to Play

1. **Enter your name** on the welcome screen
2. **Select a level** (Level 2 and 3 unlock after completing previous levels)
3. **Answer questions** by clicking on the options
4. **Watch the timer** - questions auto-submit when time runs out
5. **See instant feedback** with explanations
6. **Complete the quiz** to see your results and unlock the next level
7. **Review performance** broken down by domain

## 📁 Project Structure

```
quiz-game/
├── src/
│   ├── components/          # React components
│   │   ├── StartScreen.jsx  # Level selection screen
│   │   ├── Quiz.jsx         # Main quiz container
│   │   ├── QuizCard.jsx     # Question display
│   │   ├── Timer.jsx        # Countdown timer
│   │   ├── ProgressBar.jsx  # Quiz progress
│   │   ├── ScoreBoard.jsx   # Score display
│   │   ├── LevelComplete.jsx # Results screen
│   │   └── FinalSummary.jsx # Overall statistics
│   ├── context/
│   │   └── GameContext.jsx  # Global state management
│   ├── hooks/
│   │   ├── useQuizLogic.js  # Quiz state logic
│   │   └── useTimer.js      # Timer logic
│   ├── data/
│   │   ├── level1.json      # Beginner questions
│   │   ├── level2.json      # Intermediate questions
│   │   └── level3.json      # Advanced questions
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Styles with Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Design System

### Color Palette
- **Background Primary**: `#0a0e27` (Deep dark blue)
- **Background Secondary**: `#1a1f3a` (Lighter dark blue)
- **Accent Primary**: `#00f5ff` (Neon cyan)
- **Accent Secondary**: `#ff006e` (Neon pink)
- **Success**: `#00ff88` (Neon green)
- **Error**: `#ff3366` (Neon red)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800, 900

### Animations
- Glassmorphism cards with backdrop blur
- Gradient progress bars
- Floating particle backgrounds
- Timer urgency color transitions
- Score counting animations
- Answer feedback animations

## 🛠️ Tech Stack

- **Framework**: React 18.x
- **Build Tool**: Vite 5.x
- **Styling**: Tailwind CSS 3.x + Custom CSS
- **State Management**: React Context API + Hooks
- **Data Storage**: localStorage
- **Fonts**: Google Fonts (Inter)

## 📊 Quiz Statistics

- **Total Questions**: 37 across all levels
- **Level 1**: 10 questions (Easy)
- **Level 2**: 12 questions (Medium)
- **Level 3**: 15 questions (Hard)
- **Domains**: 5 (Computer Fundamentals, C/C++, Java, React.js, Interview Questions)

## 🏗️ Build for Production

To create a production-ready build:

```bash
npm run build
```

The optimized files will be in the `dist/` directory, ready for deployment.

To preview the production build locally:

```bash
npm run preview
```

## 🚢 Deployment

The app can be deployed to any static hosting service:

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### GitHub Pages
1. Build the project: `npm run build`
2. Push the `dist/` folder to your `gh-pages` branch
3. Enable GitHub Pages in repository settings

## 🎮 Game Rules

### Scoring
- ✅ 1 point per correct answer
- ❌ 0 points for wrong/timeout answers
- 📊 Percentage = (Correct / Total) × 100

### Level Unlocking
- Start with Level 1 unlocked
- Pass Level 1 (≥60%) to unlock Level 2
- Pass Level 2 (≥70%) to unlock Level 3
- Retry any level anytime to improve your score

### Persistence
All progress is saved locally:
- Username
- Best scores per level
- Unlocked levels
- Complete game history
- Leaderboard data

### Reset Progress
Click "Reset Progress" on the start screen to clear all saved data.

## 🎯 Tips for Success

1. **Read carefully** - Don't rush through questions
2. **Watch the timer** - Keep an eye on the countdown
3. **Learn from mistakes** - Read explanations after each answer
4. **Track your domains** - Focus on weak areas
5. **Practice regularly** - Replay levels to improve

## 🐛 Troubleshooting

### Port already in use
If port 5173 is busy, Vite will automatically use the next available port.

### Styles not loading
Make sure Tailwind CSS is properly installed:
```bash
npm install -D tailwindcss postcss autoprefixer
```

### Questions not displaying
Verify JSON files in `src/data/` are properly formatted.

### Progress not saving
Check browser's localStorage is enabled (not in private/incognito mode).

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with ❤️ using React and Tailwind CSS
- Icons and emojis for enhanced visual feedback
- Inter font family from Google Fonts

## 📧 Support

For issues or questions, please create an issue in the project repository.

---

**Happy Learning! 🚀**

*Quiz Master - Making technical interview preparation engaging and fun!*
