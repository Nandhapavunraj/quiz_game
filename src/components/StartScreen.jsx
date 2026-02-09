import React, { useState } from 'react';
import { useGame } from '../context/GameContext';

const StartScreen = ({ onStartQuiz }) => {
    const { username, setUsername, unlockedLevels, levelScores } = useGame();
    const [inputName, setInputName] = useState(username);

    const handleStartLevel = (level) => {
        if (!inputName.trim()) {
            alert('Please enter your name to continue!');
            return;
        }

        if (username !== inputName) {
            setUsername(inputName);
        }

        onStartQuiz(level);
    };

    const getLevelConfig = (level) => {
        const configs = {
            1: {
                name: 'Beginner',
                color: 'from-green-500 to-emerald-500',
                icon: '🟢',
                questions: 10,
                time: 20,
                passing: 60,
            },
            2: {
                name: 'Intermediate',
                color: 'from-yellow-500 to-orange-500',
                icon: '🟡',
                questions: 12,
                time: 15,
                passing: 70,
            },
            3: {
                name: 'Advanced',
                color: 'from-red-500 to-pink-500',
                icon: '🔴',
                questions: 15,
                time: 10,
                passing: 80,
            },
        };
        return configs[level];
    };

    const isLevelUnlocked = (level) => unlockedLevels.includes(level);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6">
            {/* Animated background particles */}
            <div className="particles absolute inset-0 opacity-30">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 bg-accent-primary rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            opacity: Math.random(),
                        }}
                    />
                ))}
            </div>

            {/* Main content */}
            <div className="relative z-10 w-full max-w-5xl space-y-8 animate-slideUp">
                {/* Title */}
                <div className="text-center space-y-4">
                    <h1 className="text-6xl font-bold text-gradient mb-2">
                        Quiz Master
                    </h1>
                    <p className="text-xl text-gray-300">
                        Test your technical knowledge across 3 challenging levels
                    </p>
                </div>

                {/* Username input */}
                {!username && (
                    <div className="glass-card p-6 max-w-md mx-auto">
                        <label className="block text-sm font-medium mb-2">Enter your name</label>
                        <input
                            type="text"
                            value={inputName}
                            onChange={(e) => setInputName(e.target.value)}
                            placeholder="Your name..."
                            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-accent-primary focus:outline-none transition-all"
                            autoFocus
                        />
                    </div>
                )}

                {username && (
                    <div className="text-center">
                        <p className="text-lg text-gray-400">
                            Welcome back, <span className="text-accent-primary font-semibold">{username}</span>!
                        </p>
                    </div>
                )}

                {/* Level cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map((level) => {
                        const config = getLevelConfig(level);
                        const unlocked = isLevelUnlocked(level);
                        const bestScore = levelScores[level];

                        return (
                            <div
                                key={level}
                                className={`glass-card p-6 space-y-4 transition-all duration-300 ${unlocked
                                        ? 'hover:scale-105 cursor-pointer'
                                        : 'opacity-50 cursor-not-allowed grayscale'
                                    }`}
                                onClick={() => unlocked && handleStartLevel(level)}
                            >
                                {/* Lock overlay */}
                                {!unlocked && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-2xl backdrop-blur-sm">
                                        <div className="text-center">
                                            <span className="text-6xl">🔒</span>
                                            <p className="text-sm text-gray-400 mt-2">
                                                Complete Level {level - 1}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Level header */}
                                <div className="flex items-center justify-between">
                                    <span className="text-4xl">{config.icon}</span>
                                    {bestScore && (
                                        <div className="text-right">
                                            <p className="text-xs text-gray-400">Best Score</p>
                                            <p className="text-lg font-bold text-accent-primary">
                                                {bestScore.percentage}%
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Level title */}
                                <div>
                                    <h3 className="text-2xl font-bold text-white">Level {level}</h3>
                                    <p className={`text-lg font-semibold bg-gradient-to-r ${config.color} bg-clip-text text-transparent`}>
                                        {config.name}
                                    </p>
                                </div>

                                {/* Level details */}
                                <div className="space-y-2 text-sm text-gray-300">
                                    <div className="flex justify-between">
                                        <span>Questions:</span>
                                        <span className="font-semibold">{config.questions}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Time per question:</span>
                                        <span className="font-semibold">{config.time}s</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Passing score:</span>
                                        <span className="font-semibold">{config.passing}%</span>
                                    </div>
                                </div>

                                {/* Start button */}
                                {unlocked && (
                                    <button className={`w-full py-3 rounded-lg bg-gradient-to-r ${config.color} text-white font-semibold hover:shadow-lg transition-all btn-hover`}>
                                        Start Quiz
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Domains covered */}
                <div className="glass-card p-6 max-w-3xl mx-auto">
                    <h3 className="text-lg font-semibold mb-4 text-center">Topics Covered</h3>
                    <div className="flex flex-wrap gap-3 justify-center">
                        {['Computer Fundamentals', 'C/C++', 'Java', 'React.js', 'Interview Questions'].map((topic) => (
                            <span
                                key={topic}
                                className="px-4 py-2 rounded-full glass-card text-sm font-medium border border-accent-primary border-opacity-30"
                            >
                                {topic}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StartScreen;
