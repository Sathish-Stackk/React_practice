
import { useState } from "react";

function TaskBoard() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Learn React", status: "Todo" },
    { id: 2, name: "Practice JavaScript", status: "Progress" },
    { id: 3, name: "Push code to GitHub", status: "Done" }
  ]);

  const moveTask = (id, status) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, status } : task
    ));
  };

  const columns = ["Todo", "Progress", "Done"];

  return (
    <div>
      <h2>Task Management Board</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {columns.map(column => (
          <div key={column} style={{ minWidth: "150px" }}>
            <h3>{column}</h3>

            {tasks.filter(t => t.status === column).map(task => (
              <div key={task.id} style={{ padding: "10px", border: "1px solid gray" }}>
                <p>{task.name}</p>

                <select
                  value={task.status}
                  onChange={e => moveTask(task.id, e.target.value)}
                >
                  {columns.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskBoard;
