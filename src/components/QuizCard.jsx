import React, { useState, useEffect } from 'react';
import Timer from './Timer';

const QuizCard = ({
    question,
    onAnswer,
    currentQuestionNumber,
    totalQuestions,
    timeLimit,
    showFeedback,
    lastAnswerCorrect
}) => {
    const [selectedAnswer, setSelectedAnswer] = useState(null);

    // Reset selection when question changes
    useEffect(() => {
        setSelectedAnswer(null);
    }, [question.id]);

    const handleOptionClick = (index) => {
        if (selectedAnswer !== null || showFeedback) return; // Already answered

        setSelectedAnswer(index);
        onAnswer(index);
    };

    const getDomainColor = (domain) => {
        const colors = {
            'Computer Fundamentals': 'from-blue-500 to-cyan-500',
            'C/C++': 'from-purple-500 to-pink-500',
            'Java': 'from-orange-500 to-red-500',
            'React.js': 'from-cyan-500 to-blue-500',
            'Interview Questions': 'from-green-500 to-emerald-500',
        };
        return colors[domain] || 'from-gray-500 to-gray-600';
    };

    const getOptionClass = (index) => {
        let baseClass = 'w-full p-4 text-left rounded-xl border-2 transition-all duration-300 btn-hover relative overflow-hidden ';

        if (showFeedback) {
            if (index === question.correctAnswer) {
                return baseClass + 'answer-correct';
            }
            if (index === selectedAnswer && index !== question.correctAnswer) {
                return baseClass + 'answer-wrong';
            }
            return baseClass + 'bg-gray-800 border-gray-700 opacity-50';
        }

        if (selectedAnswer === index) {
            return baseClass + 'bg-accent-primary bg-opacity-20 border-accent-primary scale-105';
        }

        return baseClass + 'glass-card hover:border-accent-primary hover:scale-102';
    };

    return (
        <div className="w-full max-w-3xl mx-auto animate-slideUp">
            <div className="glass-card p-8 space-y-6">
                {/* Header with domain badge and question number */}
                <div className="flex justify-between items-center">
                    <span className={`px-4 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getDomainColor(question.domain)} text-white`}>
                        {question.domain}
                    </span>
                    <span className="text-sm text-gray-400">
                        {currentQuestionNumber} / {totalQuestions}
                    </span>
                </div>

                {/* Question */}
                <div>
                    <h2 className="text-2xl font-bold text-white leading-relaxed">
                        {question.question}
                    </h2>
                </div>

                {/* Options */}
                <div className="space-y-3">
                    {question.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleOptionClick(index)}
                            disabled={showFeedback}
                            className={getOptionClass(index)}
                        >
                            <div className="flex items-center gap-3 relative z-10">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white bg-opacity-10 flex items-center justify-center font-bold">
                                    {String.fromCharCode(65 + index)}
                                </span>
                                <span className="flex-1">{option}</span>
                                {showFeedback && index === question.correctAnswer && (
                                    <span className="text-2xl">✓</span>
                                )}
                                {showFeedback && index === selectedAnswer && index !== question.correctAnswer && (
                                    <span className="text-2xl">✗</span>
                                )}
                            </div>
                        </button>
                    ))}
                </div>

                {/* Explanation (shown after answer) */}
                {showFeedback && (
                    <div className={`p-4 rounded-lg ${lastAnswerCorrect ? 'bg-success bg-opacity-10 border border-success' : 'bg-error bg-opacity-10 border border-error'} animate-slideUp`}>
                        <p className="text-sm">
                            <strong className={lastAnswerCorrect ? 'text-success' : 'text-error'}>
                                {lastAnswerCorrect ? '✓ Correct!' : '✗ Incorrect'}
                            </strong>
                            {' '}{question.explanation}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuizCard;
