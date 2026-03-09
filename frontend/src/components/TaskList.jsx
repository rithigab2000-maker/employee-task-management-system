import { useEffect, useState } from "react";
import { API } from "../api/api";
import TaskItem from "./TaskItem";

function TaskList() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {

    API.get("/tasks/")
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));

  }, []);

  return (

    <div>

      <h2>Task List</h2>

      {tasks.map(task => (

        <TaskItem key={task.id} task={task} />

      ))}

    </div>

  );
}

export default TaskList;