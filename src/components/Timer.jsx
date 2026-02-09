import React from 'react';
import { useTimer } from '../hooks/useTimer';

const Timer = ({ timeLimit, onTimeUp, isActive }) => {
    const { timeRemaining, percentage } = useTimer(timeLimit, onTimeUp);

    // Determine timer state for styling
    const getTimerClass = () => {
        if (percentage > 50) return 'timer-normal';
        if (percentage > 25) return 'timer-warning';
        return 'timer-danger';
    };

    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-28 h-28">
                {/* Background circle */}
                <svg className="transform -rotate-90 w-28 h-28">
                    <circle
                        cx="56"
                        cy="56"
                        r="45"
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth="8"
                        fill="none"
                    />
                    {/* Progress circle */}
                    <circle
                        cx="56"
                        cy="56"
                        r="45"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className={`transition-all duration-1000 ${getTimerClass()}`}
                        strokeLinecap="round"
                    />
                </svg>

                {/* Timer text */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-3xl font-bold ${getTimerClass()}`}>
                        {timeRemaining}
                    </span>
                </div>
            </div>
            <p className="mt-2 text-sm text-gray-400">seconds</p>
        </div>
    );
};

export default Timer;
