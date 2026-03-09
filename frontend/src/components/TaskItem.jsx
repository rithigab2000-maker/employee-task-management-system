import { API } from "../api/api";

function TaskItem({ task }) {

  const updateStatus = async () => {

    await API.put(`/tasks/${task.id}/`, {
      ...task,
      status: "completed"
    });

    window.location.reload();

  };

  return (

    <div>

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>Status: {task.status}</p>

      <button onClick={updateStatus}>
        Mark Completed
      </button>

    </div>

  );

}

export default TaskItem;