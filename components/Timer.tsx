import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface TimerProps {
  duration?: number; // Total duration in seconds for countdown
  restDuration?: number; // For HIIT rest
  mode: 'simple' | 'interval';
  onComplete?: () => void;
  label?: string;
}

const Timer: React.FC<TimerProps> = ({ duration = 60, restDuration = 0, mode, onComplete, label }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(false);
  const [intervalPhase, setIntervalPhase] = useState<'work' | 'rest'>('work');
  
  // Use ref for audio to avoid re-creation
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setTimeLeft(duration);
    setIntervalPhase('work');
    setIsActive(false);
  }, [duration, mode]);

  useEffect(() => {
    let interval: any = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Timer finished
      if (mode === 'simple') {
        setIsActive(false);
        if (onComplete) onComplete();
      } else if (mode === 'interval') {
        // Switch phases
        if (intervalPhase === 'work') {
          setIntervalPhase('rest');
          setTimeLeft(restDuration);
        } else {
          // End of cycle
          setIsActive(false);
          setIntervalPhase('work');
          setTimeLeft(duration);
          if (onComplete) onComplete();
        }
      }
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, intervalPhase, duration, restDuration, onComplete]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setIntervalPhase('work');
    setTimeLeft(duration);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const getProgressColor = () => {
    if (mode === 'interval' && intervalPhase === 'rest') return 'text-green-500';
    return 'text-rose-500';
  };

  const totalTime = intervalPhase === 'work' ? duration : restDuration;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative mb-4">
        {/* SVG Circle for progress */}
        <svg className="transform -rotate-90 w-32 h-32">
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-gray-200"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`progress-ring-circle ${getProgressColor()}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center text-slate-700">
           <span className="text-sm font-medium uppercase tracking-wider text-gray-400">
            {mode === 'interval' ? (intervalPhase === 'work' ? 'WORK' : 'REST') : (label || 'TIME')}
          </span>
          <span className="text-3xl font-bold">{formatTime(timeLeft)}</span>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={toggleTimer}
          className={`flex items-center justify-center w-12 h-12 rounded-full shadow-md transition-colors ${
            isActive ? 'bg-amber-100 text-amber-600' : 'bg-rose-500 text-white'
          }`}
        >
          {isActive ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
        </button>
        <button
          onClick={resetTimer}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
        >
          <RotateCcw size={20} />
        </button>
      </div>
    </div>
  );
};

export default Timer;