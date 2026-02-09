import React from 'react';
import { useGame } from '../context/GameContext';

const LevelComplete = ({ stats, level, onRestart, onBackToMenu }) => {
    const { saveScore } = useGame();

    React.useEffect(() => {
        // Save score when component mounts
        saveScore(level, stats.score, stats);
    }, []);

    const getLevelName = (lvl) => {
        const names = { 1: 'Beginner', 2: 'Intermediate', 3: 'Advanced' };
        return names[lvl];
    };

    const getDomainPerformance = () => {
        return Object.entries(stats.domainStats).map(([domain, data]) => ({
            domain,
            percentage: Math.round((data.correct / data.total) * 100),
            correct: data.correct,
            total: data.total,
        }));
    };

    const domainPerformance = getDomainPerformance();

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="w-full max-w-4xl space-y-6 animate-slideUp">
                {/* Result header */}
                <div className="text-center space-y-4">
                    {stats.passed ? (
                        <>
                            <div className="text-8xl animate-bounce">🎉</div>
                            <h1 className="text-5xl font-bold text-gradient">Congratulations!</h1>
                            <p className="text-xl text-gray-300">
                                You passed Level {level} - {getLevelName(level)}!
                            </p>
                            {level < 3 && (
                                <div className="unlock-animation">
                                    <p className="text-lg text-accent-primary font-semibold">
                                        🔓 Level {level + 1} Unlocked!
                                    </p>
                                </div>
                            )}
                        </>
                    ) : (
                        <>
                            <div className="text-8xl">😔</div>
                            <h1 className="text-5xl font-bold text-error">Not Quite There</h1>
                            <p className="text-xl text-gray-300">
                                Keep practicing! You'll get it next time.
                            </p>
                        </>
                    )}
                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Score */}
                    <div className="glass-card p-6 text-center">
                        <div className="text-5xl font-bold text-gradient mb-2">
                            {stats.percentage}%
                        </div>
                        <div className="text-sm text-gray-400">Final Score</div>
                        <div className="mt-2 text-gray-300">
                            {stats.correctAnswers} / {stats.totalQuestions} correct
                        </div>
                    </div>

                    {/* Time */}
                    <div className="glass-card p-6 text-center">
                        <div className="text-5xl font-bold text-accent-primary mb-2">
                            {Math.floor(stats.timeTaken / 60)}:{String(stats.timeTaken % 60).padStart(2, '0')}
                        </div>
                        <div className="text-sm text-gray-400">Time Taken</div>
                        <div className="mt-2 text-gray-300">
                            {stats.totalQuestions} questions
                        </div>
                    </div>

                    {/* Status */}
                    <div className="glass-card p-6 text-center">
                        <div className={`text-5xl font-bold mb-2 ${stats.passed ? 'text-success' : 'text-error'}`}>
                            {stats.passed ? '✓' : '✗'}
                        </div>
                        <div className="text-sm text-gray-400">Status</div>
                        <div className="mt-2 text-gray-300">
                            Required: {stats.passingScore}%
                        </div>
                    </div>
                </div>

                {/* Domain-wise performance */}
                <div className="glass-card p-6">
                    <h3 className="text-xl font-semibold mb-4 text-center">Domain Performance</h3>
                    <div className="space-y-3">
                        {domainPerformance.map(({ domain, percentage, correct, total }) => (
                            <div key={domain} className="space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-300">{domain}</span>
                                    <span className="font-semibold text-accent-primary">
                                        {correct}/{total} ({percentage}%)
                                    </span>
                                </div>
                                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-1000 ${percentage >= 70
                                                ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                                                : percentage >= 50
                                                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                                                    : 'bg-gradient-to-r from-red-500 to-pink-500'
                                            }`}
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={onRestart}
                        className="px-8 py-3 rounded-lg glass-card hover:border-accent-primary border-2 border-transparent transition-all btn-hover"
                    >
                        🔄 Retry Level
                    </button>

                    {stats.passed && level < 3 && (
                        <button
                            onClick={() => onBackToMenu()}
                            className="px-8 py-3 rounded-lg bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold hover:shadow-lg transition-all btn-hover"
                        >
                            Next Level →
                        </button>
                    )}

                    <button
                        onClick={onBackToMenu}
                        className="px-8 py-3 rounded-lg glass-card hover:border-accent-secondary border-2 border-transparent transition-all btn-hover"
                    >
                        🏠 Main Menu
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LevelComplete;
