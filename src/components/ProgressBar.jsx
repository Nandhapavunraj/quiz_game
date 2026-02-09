import React from 'react';

const ProgressBar = ({ current, total }) => {
    const progress = (current / total) * 100;

    return (
        <div className="w-full space-y-3">
            {/* Progress bar */}
            <div className="relative w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                >
                    <div className="h-full w-full bg-white opacity-20 animate-pulse-slow"></div>
                </div>
            </div>

            {/* Question indicators */}
            <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">
                    Question {current} of {total}
                </span>
                <span className="text-sm font-semibold text-accent-primary">
                    {Math.round(progress)}% Complete
                </span>
            </div>

            {/* Mini question dots */}
            <div className="flex gap-1 flex-wrap justify-center">
                {Array.from({ length: total }, (_, i) => (
                    <div
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${i < current
                                ? 'bg-accent-primary scale-110'
                                : i === current
                                    ? 'bg-accent-secondary scale-125 animate-pulse'
                                    : 'bg-gray-700'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProgressBar;
