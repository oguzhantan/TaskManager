import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTasks } from "../../context/TaskContext";
import { taskService } from "../../services/taskService";
import { TaskCard } from "../TaskCard/TaskCard";
import type { TaskItem } from "../../types/task";

interface Props {
  task: TaskItem;
}

export const SortableTask: React.FC<Props> = ({ task }) => {
  const { dispatch } = useTasks();

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id.toString() });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: transition || "200ms ease",
  };

  const handleDelete = async () => {
    const previous = task;
    dispatch({ type: "DELETE_TASK", payload: task.id });

    try {
      await taskService.delete(task.id);
    } catch (err) {
      console.error("Delete failed:", err);
      dispatch({ type: "ADD_TASK", payload: previous });
      alert("Silme işlemi başarısız!");
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={(e) => e.stopPropagation()}
    >
      <TaskCard task={task} onDelete={handleDelete} />
    </div>
  );
};
