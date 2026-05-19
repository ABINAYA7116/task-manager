import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const API_URL = "http://localhost:5000/api/tasks";

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {

    if (!title) {
      alert("Enter task title");
      return;
    }

    await axios.post(API_URL, {
      title,
      description,
      status: "Pending"
    });

    setTitle("");
    setDescription("");

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTasks();
  };

  const completeTask = async (id) => {
    await axios.put(`${API_URL}/${id}`, {
      status: "Completed"
    });

    fetchTasks();
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      
      <h1>Task Manager</h1>

      <div style={{ marginBottom: "20px" }}>
        
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px",
            width: "200px"
          }}
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px",
            width: "250px"
          }}
        />

        <button onClick={addTask}>
          Add Task
        </button>

      </div>

      {
        tasks.map((task) => (
          <div
            key={task._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px"
            }}
          >

            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
              Status: <b>{task.status}</b>
            </p>

            <button
              onClick={() => completeTask(task._id)}
              style={{ marginRight: "10px" }}
            >
              Complete
            </button>

            <button
              onClick={() => deleteTask(task._id)}
            >
              Delete
            </button>

          </div>
        ))
      }

    </div>
  );
}

export default App;