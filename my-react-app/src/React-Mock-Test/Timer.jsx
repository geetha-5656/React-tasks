import { useState, useEffect } from "react";

function Timer() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  const startTimer = () => {
    if (time === 0) {
      setTime(1);  
    }
    setRunning(true);
  };

  const stopTimer = () => {
    setRunning(false);
  };

  const resetTimer = () => {
    setRunning(false);
    setTime(0);
  };

  return (
    <div>
      <h2 className="text-center">Time: {time}</h2>
      <button className="btn btn-success me-4" onClick={startTimer}>Start</button>
      <button className="btn btn-danger me-4" onClick={stopTimer}>Stop</button>
      <button className="btn btn-primary" onClick={resetTimer}>Reset</button>
    </div>
  );
}

export default Timer;
