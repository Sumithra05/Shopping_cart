import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([
    { name: "Get Groceries", time: "12:39:38 PM" },
    { name: "Meal Prep", time: "12:41:38 PM" },
    { name: "Power Nap", time: "12:45:38 PM" },
    { name: "Learn React", time: "04:45:38 PM" }
  ]);

  const [event, setEvent] = useState("");

  const addTask = (e) => {
    if (e.key === "Enter" && event.trim() !== "") {
      const time = new Date().toLocaleTimeString();
      setTasks([...tasks, { name: event, time }]);
      setEvent("");
    }
  };

  const removeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "serif" }}>
      <h1>Task Tracker</h1>

      <h3>
        Input Tasks that have been completed below and keep track of the time
        when each item was added.
      </h3>

      {tasks.map((task, index) => (
        <p key={index}>
          {task.name} - {task.time}{" "}
          <span style={{ cursor: "pointer" }} onClick={() => removeTask(index)}>
            (-)
          </span>
        </p>
      ))}

      <input
        type="text"
        placeholder="Add Event..."
        value={event}
        onChange={(e) => setEvent(e.target.value)}
        onKeyDown={addTask}
      />
      <span> Press Enter to Submit</span>
    </div>
  );
}

export default App;
