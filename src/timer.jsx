import { useState, useEffect } from 'react';
import { CountdownCircleTimer } from 'react-countdown-circle-timer';

const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
};

export default function Timer({ overTimeRef, remainingRef, duration,checkPhase,onTimeUp,onRestart, initialRemaining } ) {
  const [overtimeStart, setOvertimeStart] = useState(null);
  const [overtime, setOvertime] = useState(0);
  const [key, setKey] = useState(0);

 
  useEffect(() => {
    if (overtimeStart === null) return;

    const id = setInterval(() => {
      setOvertime(Math.floor((Date.now() - overtimeStart) / 1000));
    }, 250);

    return () => clearInterval(id);
  }, [overtimeStart]); 

   useEffect(() => {
    overTimeRef.current = overtime;
  }, [overtime, overTimeRef]);

const startTimer = checkPhase === 'focus' || checkPhase === 'break'; 
 
  return (
    <div className="timer-wrapper">
      <CountdownCircleTimer
        key={key}
        isPlaying={startTimer}
        duration={duration}
        isGrowing
        rotation="counterclockwise"
        colors={['#eb3c27', '#eb3c27']}
        colorsTime={[duration, 0]}
        onComplete={() => {
          setOvertimeStart(Date.now());
          onTimeUp(); 
          return { shouldRepeat: false };
        }}
        initialRemainingTime={initialRemaining}
        onUpdate={(r) => { remainingRef.current = r; }}
       >
      
{({ remainingTime }) => {
    if (checkPhase === 'start') {
      return formatTime(duration);
    }
    if (overtimeStart === null) {
      return formatTime(remainingTime);
    }
    return `Overtime ${formatTime(overtime)}`;
  }}
      </CountdownCircleTimer>
      
    </div>
  );
}