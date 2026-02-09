import { useState, useEffect, useCallback, useRef } from 'react';

export const useTimer = (timeLimit, onTimeUp) => {
    const [timeRemaining, setTimeRemaining] = useState(timeLimit);
    const [isActive, setIsActive] = useState(false);
    const intervalRef = useRef(null);

    const startTimer = useCallback(() => {
        setIsActive(true);
        setTimeRemaining(timeLimit);
    }, [timeLimit]);

    const pauseTimer = useCallback(() => {
        setIsActive(false);
    }, []);

    const resetTimer = useCallback(() => {
        setIsActive(false);
        setTimeRemaining(timeLimit);
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    }, [timeLimit]);

    useEffect(() => {
        if (isActive && timeRemaining > 0) {
            intervalRef.current = setInterval(() => {
                setTimeRemaining((prev) => {
                    if (prev <= 1) {
                        setIsActive(false);
                        if (onTimeUp) onTimeUp();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isActive, timeRemaining, onTimeUp]);

    // Reset timer when timeLimit changes (new question)
    useEffect(() => {
        setTimeRemaining(timeLimit);
        setIsActive(true);
    }, [timeLimit]);

    const percentage = (timeRemaining / timeLimit) * 100;

    return {
        timeRemaining,
        isActive,
        percentage,
        startTimer,
        pauseTimer,
        resetTimer,
    };
};
