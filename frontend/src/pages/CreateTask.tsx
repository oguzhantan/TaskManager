import { useNavigate } from "react-router-dom";
import { useTasks, createTask } from "../context/TaskContext";
import { TaskForm } from "../components/TaskForm/TaskForm";

export const CreateTask: React.FC = () => {
  const { dispatch } = useTasks();
  const navigate = useNavigate();

  const handleCreate = async (formData: any) => {
    try {
      await createTask(formData, dispatch);
      navigate("/");
    } catch (err) {
      console.error("Task creation failed:", err);
      alert("Task oluşturulamadı. Lütfen tekrar deneyin.");
    }
  };

  return <TaskForm submitLabel="Create Task" onSubmit={handleCreate} />;
};
