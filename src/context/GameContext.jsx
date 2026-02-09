import React, { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

export const useGame = () => {
    const context = useContext(GameContext);
    if (!context) {
        throw new Error('useGame must be used within GameProvider');
    }
    return context;
};

export const GameProvider = ({ children }) => {
    // Load state from localStorage
    const [username, setUsername] = useState(() => {
        return localStorage.getItem('quizUsername') || '';
    });

    const [unlockedLevels, setUnlockedLevels] = useState(() => {
        const saved = localStorage.getItem('quizUnlockedLevels');
        return saved ? JSON.parse(saved) : [1];
    });

    const [levelScores, setLevelScores] = useState(() => {
        const saved = localStorage.getItem('quizLevelScores');
        return saved ? JSON.parse(saved) : {};
    });

    const [gameHistory, setGameHistory] = useState(() => {
        const saved = localStorage.getItem('quizGameHistory');
        return saved ? JSON.parse(saved) : [];
    });

    const [currentLevel, setCurrentLevel] = useState(null);

    // Save username to localStorage
    useEffect(() => {
        if (username) {
            localStorage.setItem('quizUsername', username);
        }
    }, [username]);

    // Save unlocked levels to localStorage
    useEffect(() => {
        localStorage.setItem('quizUnlockedLevels', JSON.stringify(unlockedLevels));
    }, [unlockedLevels]);

    // Save scores to localStorage
    useEffect(() => {
        localStorage.setItem('quizLevelScores', JSON.stringify(levelScores));
    }, [levelScores]);

    // Save game history to localStorage
    useEffect(() => {
        localStorage.setItem('quizGameHistory', JSON.stringify(gameHistory));
    }, [gameHistory]);

    const unlockLevel = (levelNumber) => {
        if (!unlockedLevels.includes(levelNumber)) {
            setUnlockedLevels([...unlockedLevels, levelNumber]);
        }
    };

    const saveScore = (level, score, stats) => {
        const newScore = {
            level,
            score,
            percentage: stats.percentage,
            correctAnswers: stats.correctAnswers,
            totalQuestions: stats.totalQuestions,
            domainStats: stats.domainStats,
            timeTaken: stats.timeTaken,
            passed: stats.passed,
            timestamp: new Date().toISOString(),
        };

        // Update best score for the level
        const currentBest = levelScores[level];
        if (!currentBest || score > (currentBest.score || 0)) {
            setLevelScores({
                ...levelScores,
                [level]: newScore,
            });
        }

        // Add to history
        setGameHistory([newScore, ...gameHistory]);

        // Unlock next level if passed
        if (stats.passed && level < 3) {
            unlockLevel(level + 1);
        }
    };

    const resetProgress = () => {
        if (window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
            setUnlockedLevels([1]);
            setLevelScores({});
            setGameHistory([]);
            localStorage.removeItem('quizUnlockedLevels');
            localStorage.removeItem('quizLevelScores');
            localStorage.removeItem('quizGameHistory');
        }
    };

    const value = {
        username,
        setUsername,
        unlockedLevels,
        levelScores,
        gameHistory,
        currentLevel,
        setCurrentLevel,
        unlockLevel,
        saveScore,
        resetProgress,
    };

    return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
