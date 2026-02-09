import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import QuizCard from './QuizCard';
import Timer from './Timer';
import ProgressBar from './ProgressBar';
import ScoreBoard from './ScoreBoard';
import LevelComplete from './LevelComplete';
import { useQuizLogic } from '../hooks/useQuizLogic';

// Import quiz data
import level1Data from '../data/level1.json';
import level2Data from '../data/level2.json';
import level3Data from '../data/level3.json';

const Quiz = ({ level, onComplete, onBackToMenu }) => {
    const { setCurrentLevel } = useGame();
    const [correctStreak, setCorrectStreak] = useState(0);

    // Get the appropriate quiz data
    const quizData = level === 1 ? level1Data : level === 2 ? level2Data : level3Data;

    const {
        currentQuestion,
        currentQuestionIndex,
        score,
        isQuizComplete,
        showFeedback,
        lastAnswerCorrect,
        handleAnswer,
        handleTimeUp,
        restartQuiz,
        getStats,
        totalQuestions,
    } = useQuizLogic(quizData);

    useEffect(() => {
        setCurrentLevel(level);
    }, [level, setCurrentLevel]);

    // Update streak
    useEffect(() => {
        if (showFeedback) {
            if (lastAnswerCorrect) {
                setCorrectStreak((prev) => prev + 1);
            } else {
                setCorrectStreak(0);
            }
        }
    }, [showFeedback, lastAnswerCorrect]);

    const handleRestart = () => {
        restartQuiz();
        setCorrectStreak(0);
    };

    // If quiz is complete, show results
    if (isQuizComplete) {
        return (
            <LevelComplete
                stats={getStats()}
                level={level}
                onRestart={handleRestart}
                onBackToMenu={onBackToMenu}
            />
        );
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 space-y-6">
            {/* Header with level info */}
            <div className="w-full max-w-3xl flex justify-between items-center">
                <button
                    onClick={() => {
                        if (window.confirm('Are you sure you want to quit? Your progress will be lost.')) {
                            onBackToMenu();
                        }
                    }}
                    className="px-4 py-2 rounded-lg glass-card hover:border-accent-primary border-2 border-transparent transition-all text-sm"
                >
                    ← Back
                </button>

                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gradient">
                        Level {level} - {quizData.difficulty.toUpperCase()}
                    </h2>
                </div>

                <div className="w-24"></div> {/* Spacer for balance */}
            </div>

            {/* Progress bar */}
            <div className="w-full max-w-3xl">
                <ProgressBar current={currentQuestionIndex + 1} total={totalQuestions} />
            </div>

            {/* Main quiz area */}
            <div className="flex flex-col lg:flex-row gap-6 w-full max-w-5xl items-start">
                {/* Quiz card (left/main) */}
                <div className="flex-1 w-full">
                    <QuizCard
                        question={currentQuestion}
                        onAnswer={handleAnswer}
                        currentQuestionNumber={currentQuestionIndex + 1}
                        totalQuestions={totalQuestions}
                        timeLimit={quizData.timePerQuestion}
                        showFeedback={showFeedback}
                        lastAnswerCorrect={lastAnswerCorrect}
                    />
                </div>

                {/* Sidebar (right) */}
                <div className="w-full lg:w-64 space-y-4">
                    {/* Timer */}
                    <div className="glass-card p-4 flex justify-center">
                        <Timer
                            timeLimit={quizData.timePerQuestion}
                            onTimeUp={handleTimeUp}
                            isActive={!showFeedback}
                            key={currentQuestion.id} // Reset timer for each question
                        />
                    </div>

                    {/* Score */}
                    <ScoreBoard
                        score={score}
                        totalQuestions={currentQuestionIndex + 1}
                        correctStreak={correctStreak}
                    />

                    {/* Level info */}
                    <div className="glass-card p-4 space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-400">Level:</span>
                            <span className="font-semibold">{level}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Pass Score:</span>
                            <span className="font-semibold text-accent-primary">
                                {quizData.passingScore}%
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Current:</span>
                            <span className={`font-semibold ${Math.round((score / (currentQuestionIndex + 1)) * 100) >= quizData.passingScore
                                    ? 'text-success'
                                    : 'text-error'
                                }`}>
                                {Math.round((score / (currentQuestionIndex + 1)) * 100)}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Quiz;
