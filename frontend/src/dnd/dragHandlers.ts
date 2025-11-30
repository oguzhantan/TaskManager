import type { DragOverEvent, DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import type { TaskItem } from "../types/task";
import { taskService } from "../services/taskService";

type ColumnKey = "todo" | "in-progress" | "done";

export const stateToColumn = (state: TaskItem["state"]): ColumnKey =>
  state === 1 ? "in-progress" : state === 2 ? "done" : "todo";

export const columnToState = (col: ColumnKey): TaskItem["state"] =>
  col === "in-progress" ? 1 : col === "done" ? 2 : 0;

export const handleTaskDragOver = ({
  event,
  tasks,
  dispatch,
}: {
  event: DragOverEvent;
  tasks: TaskItem[];
  dispatch: any;
}) => {
  const { active, over } = event;
  if (!active || !over) return;

  const activeId = active.id.toString();
  const overId = over.id.toString();

  if (activeId === overId) return;

  const activeTask = tasks.find((t) => t.id.toString() === activeId);
  if (!activeTask) return;

  const isColumnDrop = ["todo", "in-progress", "done"].includes(overId);

  if (isColumnDrop) {
    const targetState = columnToState(overId as ColumnKey);
    if (activeTask.state !== targetState) {
      dispatch({
        type: "UPDATE_TASK",
        payload: { ...activeTask, state: targetState },
      });
    }
    return;
  }

  const overTask = tasks.find((t) => t.id.toString() === overId);
  if (!overTask) return;

  const activeCol = stateToColumn(activeTask.state);
  const overCol = stateToColumn(overTask.state);

  if (activeCol === overCol) {
    const sameColTasks = tasks.filter((t) => t.state === activeTask.state);
    const oldIndex = sameColTasks.findIndex((t) => t.id === activeTask.id);
    const newIndex = sameColTasks.findIndex((t) => t.id === overTask.id);

    if (oldIndex !== newIndex) {
      const reordered = arrayMove(sameColTasks, oldIndex, newIndex);
      const others = tasks.filter((t) => t.state !== activeTask.state);

      dispatch({
        type: "SET_TASKS",
        payload: [...others, ...reordered],
      });
    }

    return;
  }

  dispatch({
    type: "UPDATE_TASK",
    payload: { ...activeTask, state: overTask.state },
  });
};

export const handleTaskDragEnd = async ({
  event,
  tasks,
  dispatch,
}: {
  event: DragEndEvent;
  tasks: TaskItem[];
  dispatch: any;
}) => {
  const { active } = event;

  const task = tasks.find((t) => t.id.toString() === active.id.toString());
  if (!task) return;

  try {
    await taskService.update(task.id, task);
  } catch (err) {
    console.error("Update failed, restoring tasks.");
    const fresh = await taskService.getAll();
    dispatch({ type: "SET_TASKS", payload: fresh });
  }
};
