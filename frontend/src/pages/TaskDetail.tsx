import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { taskService } from "../services/taskService";
import type { TaskItem } from "../types/task";

export const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [task, setTask] = useState<TaskItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      taskService.getById(Number(id))
        .then(data => setTask(data))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!task) return <div>Task not found</div>;

  const stateLabel = task.state === 0 ? "To Do" : task.state === 1 ? "In Progress" : "Done";

  return (
    <div>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <p>Status: {stateLabel}</p>
      <p>Due: {new Date(task.dueDate).toLocaleDateString()}</p>
    </div>
  );
};
