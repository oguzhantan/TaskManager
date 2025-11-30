import { useNavigate } from "react-router-dom";
import type { TaskItem } from "../../types/task";
import styles from "./TaskCard.module.css";
import { Button } from "../ui/Button/Button";


interface Props {
  task: TaskItem;
  onDelete: (id: number) => void;
}

export const TaskCard: React.FC<Props> = ({ task, onDelete }) => {
  const navigate = useNavigate();

  const stateInfo = {
    0: { label: "To Do", color: "#FB923C" },
    1: { label: "In Progress", color: "#3B82F6" },
    2: { label: "Done", color: "#16A34A" },
  } as const;

  const { label, color } = stateInfo[task.state];

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      onDelete(task.id);
    }
  };

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{task.title}</h3>
      <p className={styles.description}>{task.description}</p>

      <p className={styles.status}>
        <strong>Status:</strong>{" "}
        <span className={styles.statusLabel} style={{ color }}>
          {label}
        </span>
      </p>

      <p className={styles.due}>
        <strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}
      </p>

      <div className={styles.buttonGroup}>
        <Button 
          variant="primary" 
          onClick={() => navigate(`/tasks/update/${task.id}`)}
        >
          Update
        </Button >
        <Button  
          variant="danger" 
          onClick={handleDelete}>
           Delete
        </Button >
      </div>
    </div>
  );
};
