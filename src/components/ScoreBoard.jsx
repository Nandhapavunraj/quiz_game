import React, { useEffect, useState } from 'react';

const ScoreBoard = ({ score, totalQuestions, correctStreak = 0 }) => {
    const [displayScore, setDisplayScore] = useState(0);
    const accuracy = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

    // Animate score counting
    useEffect(() => {
        const duration = 500;
        const steps = 20;
        const increment = score / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= score) {
                setDisplayScore(score);
                clearInterval(timer);
            } else {
                setDisplayScore(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [score]);

    return (
        <div className="glass-card p-4">
            <div className="flex items-center justify-between gap-6">
                {/* Score */}
                <div className="flex flex-col items-center">
                    <span className="text-3xl font-bold text-gradient">{displayScore}</span>
                    <span className="text-xs text-gray-400">Score</span>
                </div>

                {/* Divider */}
                <div className="h-12 w-px bg-gradient-to-b from-transparent via-accent-primary to-transparent"></div>

                {/* Accuracy */}
                <div className="flex flex-col items-center">
                    <span className="text-3xl font-bold" style={{ color: accuracy >= 70 ? '#00ff88' : '#ffd700' }}>
                        {accuracy}%
                    </span>
                    <span className="text-xs text-gray-400">Accuracy</span>
                </div>

                {/* Divider */}
                <div className="h-12 w-px bg-gradient-to-b from-transparent via-accent-secondary to-transparent"></div>

                {/* Streak */}
                <div className="flex flex-col items-center">
                    <span className="text-3xl font-bold text-accent-secondary">
                        {correctStreak > 0 ? `🔥${correctStreak}` : '-'}
                    </span>
                    <span className="text-xs text-gray-400">Streak</span>
                </div>
            </div>
        </div>
    );
};

export default ScoreBoard;
