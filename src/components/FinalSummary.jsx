import React from 'react';
import { useGame } from '../context/GameContext';

const FinalSummary = ({ onBackToMenu }) => {
    const { levelScores, gameHistory, username } = useGame();

    // Calculate overall statistics
    const calculateOverallStats = () => {
        const levels = Object.keys(levelScores).length;
        const totalScore = Object.values(levelScores).reduce((sum, level) => sum + level.score, 0);
        const totalQuestions = Object.values(levelScores).reduce((sum, level) => sum + level.totalQuestions, 0);
        const overallPercentage = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

        // Find best and worst domains
        const domainMap = {};
        Object.values(levelScores).forEach((level) => {
            Object.entries(level.domainStats).forEach(([domain, stats]) => {
                if (!domainMap[domain]) {
                    domainMap[domain] = { correct: 0, total: 0 };
                }
                domainMap[domain].correct += stats.correct;
                domainMap[domain].total += stats.total;
            });
        });

        const domainPerformances = Object.entries(domainMap).map(([domain, stats]) => ({
            domain,
            percentage: Math.round((stats.correct / stats.total) * 100),
        }));

        domainPerformances.sort((a, b) => b.percentage - a.percentage);

        return {
            levels,
            totalScore,
            totalQuestions,
            overallPercentage,
            bestDomain: domainPerformances[0],
            weakestDomain: domainPerformances[domainPerformances.length - 1],
        };
    };

    const stats = calculateOverallStats();

    // Get top scores from history
    const getLeaderboard = () => {
        const sortedHistory = [...gameHistory]
            .sort((a, b) => b.percentage - a.percentage)
            .slice(0, 10);
        return sortedHistory;
    };

    const leaderboard = getLeaderboard();

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="w-full max-w-6xl space-y-6 animate-slideUp">
                {/* Header */}
                <div className="text-center space-y-4">
                    <div className="text-8xl">🏆</div>
                    <h1 className="text-5xl font-bold text-gradient">All Levels Complete!</h1>
                    <p className="text-xl text-gray-300">
                        Congratulations {username}! Here's your overall performance.
                    </p>
                </div>

                {/* Overall stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="glass-card p-6 text-center">
                        <div className="text-5xl font-bold text-gradient mb-2">{stats.levels}</div>
                        <div className="text-sm text-gray-400">Levels Completed</div>
                    </div>

                    <div className="glass-card p-6 text-center">
                        <div className="text-5xl font-bold text-accent-primary mb-2">
                            {stats.overallPercentage}%
                        </div>
                        <div className="text-sm text-gray-400">Overall Score</div>
                    </div>

                    <div className="glass-card p-6 text-center">
                        <div className="text-5xl font-bold text-success mb-2">{stats.totalScore}</div>
                        <div className="text-sm text-gray-400">
                            Correct Answers ({stats.totalQuestions} total)
                        </div>
                    </div>

                    <div className="glass-card p-6 text-center">
                        <div className="text-4xl mb-2">
                            {stats.overallPercentage >= 80 ? '🌟' : stats.overallPercentage >= 60 ? '⭐' : '💫'}
                        </div>
                        <div className="text-sm text-gray-400">Achievement</div>
                    </div>
                </div>

                {/* Domain performance */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="glass-card p-6">
                        <h3 className="text-xl font-semibold mb-4 text-center text-success">
                            💪 Strongest Domain
                        </h3>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-accent-primary">
                                {stats.bestDomain?.domain}
                            </p>
                            <p className="text-4xl font-bold text-success mt-2">
                                {stats.bestDomain?.percentage}%
                            </p>
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-xl font-semibold mb-4 text-center text-warning">
                            📚 Area for Improvement
                        </h3>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-accent-secondary">
                                {stats.weakestDomain?.domain}
                            </p>
                            <p className="text-4xl font-bold text-yellow-500 mt-2">
                                {stats.weakestDomain?.percentage}%
                            </p>
                        </div>
                    </div>
                </div>

                {/* Level breakdown */}
                <div className="glass-card p-6">
                    <h3 className="text-xl font-semibold mb-4 text-center">Level Breakdown</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[1, 2, 3].map((level) => {
                            const score = levelScores[level];
                            if (!score) return null;

                            return (
                                <div key={level} className="bg-gray-800 bg-opacity-50 p-4 rounded-lg">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-semibold">Level {level}</span>
                                        <span className={`text-xl ${score.passed ? 'text-success' : 'text-error'}`}>
                                            {score.passed ? '✓' : '✗'}
                                        </span>
                                    </div>
                                    <div className="text-3xl font-bold text-accent-primary mb-1">
                                        {score.percentage}%
                                    </div>
                                    <div className="text-sm text-gray-400">
                                        {score.correctAnswers}/{score.totalQuestions} correct
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Leaderboard */}
                <div className="glass-card p-6">
                    <h3 className="text-xl font-semibold mb-4 text-center">🏅 Your Top 10 Attempts</h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                        {leaderboard.map((entry, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-3 bg-gray-800 bg-opacity-50 rounded-lg"
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl font-bold text-gray-500">#{index + 1}</span>
                                    <div>
                                        <div className="font-semibold">
                                            Level {entry.level} - {entry.percentage}%
                                        </div>
                                        <div className="text-sm text-gray-400">
                                            {new Date(entry.timestamp).toLocaleDateString()}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-accent-primary font-semibold">
                                        {entry.correctAnswers}/{entry.totalQuestions}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={onBackToMenu}
                        className="px-8 py-3 rounded-lg bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold hover:shadow-lg transition-all btn-hover"
                    >
                        🏠 Back to Menu
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FinalSummary;
