import React, { useState } from 'react';
import { GameProvider } from './context/GameContext';
import StartScreen from './components/StartScreen';
import Quiz from './components/Quiz';
import FinalSummary from './components/FinalSummary';
import './index.css';

function App() {
    const [currentScreen, setCurrentScreen] = useState('start'); // 'start', 'quiz', 'summary'
    const [selectedLevel, setSelectedLevel] = useState(null);

    const handleStartQuiz = (level) => {
        setSelectedLevel(level);
        setCurrentScreen('quiz');
    };

    const handleBackToMenu = () => {
        setSelectedLevel(null);
        setCurrentScreen('start');
    };

    const handleViewSummary = () => {
        setCurrentScreen('summary');
    };

    return (
        <GameProvider>
            <div className="relative min-h-screen">
                {/* Background gradient */}
                <div className="fixed inset-0 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary -z-10" />

                {/* Animated background shapes */}
                <div className="fixed inset-0 -z-10 opacity-20">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-primary rounded-full blur-3xl animate-pulse-slow" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
                </div>

                {/* Main content */}
                {currentScreen === 'start' && (
                    <StartScreen onStartQuiz={handleStartQuiz} onViewSummary={handleViewSummary} />
                )}

                {currentScreen === 'quiz' && selectedLevel && (
                    <Quiz level={selectedLevel} onBackToMenu={handleBackToMenu} />
                )}

                {currentScreen === 'summary' && (
                    <FinalSummary onBackToMenu={handleBackToMenu} />
                )}

                {/* Footer */}
                <footer className="fixed bottom-4 left-0 right-0 text-center text-sm text-gray-500 z-50">
                    <p>Quiz Master © 2026 | Technical Interview Preparation</p>
                </footer>
            </div>
        </GameProvider>
    );
}

export default App;
