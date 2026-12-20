
import { useState } from "react";

function ProductivityDashboard() {
  const [sessions, setSessions] = useState([]);
  const [task, setTask] = useState("");

  const addSession = () => {
    if (!task.trim()) return;

    setSessions(prev => [
      ...prev,
      { id: Date.now(), task, minutes: 25 }
    ]);

    setTask("");
  };

  const totalMinutes = sessions.reduce(
    (sum, session) => sum + session.minutes, 0
  );

  return (
    <div>
      <h2>Productivity Dashboard</h2>

      <input
        value={task}
        onChange={e => setTask(e.target.value)}
        placeholder="What did you work on?"
      />

      <button onClick={addSession}>Complete 25-min Session</button>

      <h3>Completed Sessions: {sessions.length}</h3>
      <h3>Total Focus Time: {totalMinutes} minutes</h3>

      <h3>Activity History</h3>

      {sessions.map(session => (
        <p key={session.id}>
          {session.task} — {session.minutes} min
        </p>
      ))}
    </div>
  );
}

export default ProductivityDashboard;
