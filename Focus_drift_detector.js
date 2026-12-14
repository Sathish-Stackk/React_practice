
import { useState } from "react";

export default function FocusDriftDetector() {
  const [task, setTask] = useState("");
  const [interruptions, setInterruptions] = useState(0);
  const [completed, setCompleted] = useState(false);

  const reset = () => {
    setInterruptions(0);
    setCompleted(false);
  };

  return (
    <div>
      <h2>Focus Drift Detector</h2>

      <input
        placeholder="What are you working on?"
        value={task}
        onChange={e => setTask(e.target.value)}
      />

      <h3>Distractions: {interruptions}</h3>

      <button onClick={() => setInterruptions(n => n + 1)}>
        I Got Distracted
      </button>

      <button onClick={() => setCompleted(true)}>
        Complete Task
      </button>

      {completed && <p>Task completed: {task} 🎉</p>}

      <button onClick={reset}>Reset Session</button>
    </div>
  );
}
