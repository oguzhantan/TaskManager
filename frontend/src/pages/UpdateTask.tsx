// src/pages/UpdateTask.tsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { taskService } from "../services/taskService";
import type { TaskItem } from "../types/task";
import { TaskForm } from "../components/TaskForm/TaskForm";
import { useTasks } from "../context/TaskContext";

interface Props {
  onUpdate?: (task: TaskItem) => void;
}

export const UpdateTask: React.FC<Props> = ({ onUpdate }) => {
  const { id } = useParams();
  const taskId = Number(id);
  const { dispatch } = useTasks();
  const navigate = useNavigate();

  const [task, setTask] = useState<TaskItem | null>(null);

  // Task verisini çek
  useEffect(() => {
    if (!isNaN(taskId)) {
      taskService.getById(taskId).then(setTask);
    }
  }, [taskId]);

  // Submit fonksiyonu
  const handleUpdate = async (formData: Partial<TaskItem>) => {
    if (!task) return;
    const updated = { ...task, ...formData };
    try {
      await taskService.update(taskId, updated);
      dispatch({ type: "UPDATE_TASK", payload: updated });
      onUpdate?.(updated);

      // Başarılı güncellemeden sonra TaskList sayfasına yönlendir
      navigate("/");
    } catch (err) {
      console.error("Task update failed:", err);
      alert("Task güncellenemedi. Lütfen tekrar deneyin.");
    }
  };

  if (!task) return <p>Loading...</p>;

  return (
    <TaskForm
      initialTask={task}
      submitLabel="Save Changes"
      onSubmit={handleUpdate}
    />
  );
};
