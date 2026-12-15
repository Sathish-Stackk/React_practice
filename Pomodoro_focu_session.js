
import { useEffect, useState } from "react";

function FocusSession() {
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || seconds === 0) return;

    const timer = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [running, seconds]);

  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  return (
    <div>
      <h2>Focus Session</h2>

      <h1>
        {String(minutes).padStart(2, "0")}:
        {String(remaining).padStart(2, "0")}
      </h1>

      <button onClick={() => setRunning(!running)}>
        {running ? "Pause" : "Start"}
      </button>

      <button onClick={() => {
        setRunning(false);
        setSeconds(1500);
      }}>
        Reset
      </button>

      {seconds === 0 && <h3>Session Completed!</h3>}
    </div>
  );
}

export default FocusSession;
