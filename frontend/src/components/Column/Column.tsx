import React from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { SortableTask } from "../SortableTask/SortableTask";
import type { TaskItem } from "../../types/task";
import styles from "./Column.module.css";

interface Props {
  id: string;
  title: string;
  items: TaskItem[];
}

export const Column: React.FC<Props> = ({ id, title, items }) => {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div ref={setNodeRef} className={styles.column}>
      <h3 className={styles.title}>{title}</h3>

      <SortableContext items={items.map((t) => t.id.toString())}>
        <div className={styles.taskList}>
          {items.length > 0 ? (
            items.map((t) => <SortableTask key={t.id} task={t} />)
          ) : (
            <p className={styles.empty}>Empty</p>
          )}
        </div>
      </SortableContext>
    </div>
  );
};
