import { useState, useEffect, useCallback } from 'react';

export const useQuizLogic = (quizData) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [isQuizComplete, setIsQuizComplete] = useState(false);
    const [showFeedback, setShowFeedback] = useState(false);
    const [lastAnswerCorrect, setLastAnswerCorrect] = useState(null);
    const [domainStats, setDomainStats] = useState({});
    const [startTime] = useState(Date.now());

    const currentQuestion = quizData?.questions[currentQuestionIndex];

    const handleAnswer = useCallback((selectedIndex) => {
        if (showFeedback) return; // Prevent multiple answers

        const correct = selectedIndex === currentQuestion.correctAnswer;
        setLastAnswerCorrect(correct);
        setShowFeedback(true);

        // Update score
        if (correct) {
            setScore((prev) => prev + 1);
        }

        // Update domain stats
        const domain = currentQuestion.domain;
        setDomainStats((prev) => ({
            ...prev,
            [domain]: {
                total: (prev[domain]?.total || 0) + 1,
                correct: (prev[domain]?.correct || 0) + (correct ? 1 : 0),
            },
        }));

        // Save answer
        setAnswers((prev) => [
            ...prev,
            {
                questionId: currentQuestion.id,
                question: currentQuestion.question,
                domain: currentQuestion.domain,
                selectedAnswer: selectedIndex,
                correctAnswer: currentQuestion.correctAnswer,
                correct,
                explanation: currentQuestion.explanation,
            },
        ]);

        // Auto-advance after showing feedback
        setTimeout(() => {
            nextQuestion();
        }, 1500);
    }, [currentQuestion, showFeedback]);

    const nextQuestion = useCallback(() => {
        setShowFeedback(false);
        setLastAnswerCorrect(null);

        if (currentQuestionIndex < quizData.questions.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
        } else {
            setIsQuizComplete(true);
        }
    }, [currentQuestionIndex, quizData]);

    const handleTimeUp = useCallback(() => {
        if (!showFeedback) {
            handleAnswer(-1); // -1 indicates time ran out
        }
    }, [handleAnswer, showFeedback]);

    const restartQuiz = useCallback(() => {
        setCurrentQuestionIndex(0);
        setScore(0);
        setAnswers([]);
        setIsQuizComplete(false);
        setShowFeedback(false);
        setLastAnswerCorrect(null);
        setDomainStats({});
    }, []);

    const getStats = useCallback(() => {
        const totalQuestions = quizData.totalQuestions;
        const percentage = Math.round((score / totalQuestions) * 100);
        const passed = percentage >= quizData.passingScore;
        const timeTaken = Math.round((Date.now() - startTime) / 1000);

        return {
            score,
            totalQuestions,
            correctAnswers: score,
            percentage,
            passed,
            domainStats,
            timeTaken,
            passingScore: quizData.passingScore,
        };
    }, [score, quizData, domainStats, startTime]);

    return {
        currentQuestion,
        currentQuestionIndex,
        score,
        answers,
        isQuizComplete,
        showFeedback,
        lastAnswerCorrect,
        handleAnswer,
        handleTimeUp,
        nextQuestion,
        restartQuiz,
        getStats,
        totalQuestions: quizData?.totalQuestions || 0,
    };
};
