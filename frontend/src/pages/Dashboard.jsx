import { useEffect, useState } from "react";
import { API } from "../api/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    API.get("/tasks/")
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const updateStatus = async (id) => {
    try {
      await API.put(`/tasks/${id}/`, {
        status: "completed"
      });

      const updatedTasks = tasks.map(task =>
        task.id === id ? { ...task, status: "completed" } : task
      );

      setTasks(updatedTasks);

    } catch (err) {
      console.log(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}/`);

      const updatedTasks = tasks.filter(task => task.id !== id);

      setTasks(updatedTasks);

    } catch (err) {
      console.log(err);
    }
  };

  /* TASK STATS */

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === "completed").length;
  const pendingTasks = tasks.filter(task => task.status !== "completed").length;

  /* SEARCH + FILTER */

  const filteredTasks = tasks
    .filter(task =>
      task.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter(task => {
      if (filter === "completed") return task.status === "completed";
      if (filter === "pending") return task.status !== "completed";
      return true;
    });

  return (

    <div className={darkMode ? "dark dashboard-layout" : "dashboard-layout"}>

    {/* SIDEBAR */}

      <div className="sidebar">

        <h2>Task Manager</h2>

        <button onClick={() => navigate("/create-task")}>Create Task</button>
        <button onClick={() => setDarkMode(!darkMode)}>{darkMode ? "Light Mode" : "Dark Mode"}</button>
        <button className="logout-btn" onClick={logout}>Logout</button>

      </div>

    {/* DASHBOARD CONTENT */}

      <div className="dashboard-content">

        <h1 style={{ marginBottom: "30px" }}>Employee Task Dashboard</h1>

    {/* SEARCH + FILTER */}

      <div className="task-controls">
       
        <input type="text" placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)}/>
        
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Tasks</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
        </select>

      </div>

    {/* TASK STATS */}
    
    <div className="stats-container">
      
      <div className="stat-box">
        <h3>Total Tasks</h3>
        <p>{totalTasks}</p>
      </div>

      <div className="stat-box">
        <h3>Completed</h3>
        <p>{completedTasks}</p>
      </div>

      <div className="stat-box">
        <h3>Pending</h3>
        <p>{pendingTasks}</p>
      </div>

    </div>

    {/* TASK LIST */}

        {tasks.length === 0 ? (

          <div className="empty-state">

            <h2>No Tasks Yet</h2>
            <p>Create your first task to get started.</p>

            <button onClick={() => navigate("/create-task")}>
              Create Task
            </button>

          </div>

        ) : (

          filteredTasks.map(task => (

            <div className="task-card" key={task.id}>

              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>
                Status:
                <span className={task.status === "completed" ? "badge-completed" : "badge-pending"}>
                  {task.status}
                </span>
              </p>

              <div className="task-buttons">

                <button onClick={() => updateStatus(task.id)}>
                  Mark Completed
                </button>

                <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>

  );

}

export default Dashboard;