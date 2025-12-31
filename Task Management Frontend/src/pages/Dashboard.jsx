import { useEffect, useState } from "react";
import API from "../api/axios";
import TaskCard from "../components/TaskCard";
import Pagination from "../components/Pagination";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);

  const fetchTasks = async () => {
    const res = await API.get(`/tasks?page=${page}`);
    setTasks(res.data.tasks);
  };

  useEffect(() => {
    fetchTasks();
  }, [page]);

  return (
    <div>
      <h2>My Tasks</h2>
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} refresh={fetchTasks} />
      ))}
      <Pagination page={page} setPage={setPage} />
    </div>
  );
}
