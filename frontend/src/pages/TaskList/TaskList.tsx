import { useState } from "react";
import { DndContext, PointerSensor, useSensor, useSensors, closestCenter } from "@dnd-kit/core";
import { useTasks } from "../../context/TaskContext";
import { Column } from "../../components/Column/Column";
import { handleTaskDragOver, handleTaskDragEnd, stateToColumn } from "../../dnd/dragHandlers";
import { FilterBar } from "../../components/FilterBar/FilterBar";
import type { FilterType } from "../../components/FilterBar/FilterBar";import styles from "./TaskList.module.css";

export default function TaskList() {
  const { state, dispatch } = useTasks();
  const { tasks } = state;

  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  // Kanban kolonlarındaki taskleri filtrele
  const getColumnTasks = (col: "todo" | "in-progress" | "done") =>
    tasks.filter(t => stateToColumn(t.state) === col)
         .filter(t => activeFilter === "all" ? true : stateToColumn(t.state) === activeFilter);

  return (
    <>
      <FilterBar currentFilter={activeFilter} onChange={setActiveFilter} />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragOver={e => handleTaskDragOver({ event: e, tasks, dispatch })}
        onDragEnd={e => handleTaskDragEnd({ event: e, tasks, dispatch })}
      >
        <div className={styles.container}>
          <Column id="todo" title="To Do" items={getColumnTasks("todo")} />
          <Column id="in-progress" title="In Progress" items={getColumnTasks("in-progress")} />
          <Column id="done" title="Done" items={getColumnTasks("done")} />
        </div>
      </DndContext>
    </>
  );
}
