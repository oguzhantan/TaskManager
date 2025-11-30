import React, { useState } from "react";
import type { TaskItem, TaskCreateDto } from "../../types/task";
import styles from "./TaskForm.module.css";

interface Props {
  initialTask?: TaskItem; // Update için
  submitLabel: string;
  onSubmit: (formData: TaskCreateDto | Partial<TaskItem>) => Promise<void>;
}

export const TaskForm: React.FC<Props> = ({ initialTask, submitLabel, onSubmit }) => {
  const [title, setTitle] = useState(initialTask?.title || "");
  const [description, setDescription] = useState(initialTask?.description || "");
  const [dueDate, setDueDate] = useState(initialTask?.dueDate.split("T")[0] || "");
  const [state, setState] = useState<TaskItem["state"]>(initialTask?.state || 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({ title, description, dueDate, state });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{submitLabel}</h2>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="title" className={styles.label}>Title</label>
          <input id="title" className={styles.input} value={title} onChange={e => setTitle(e.target.value)} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description" className={styles.label}>Description</label>
          <textarea id="description" className={styles.textarea} value={description} onChange={e => setDescription(e.target.value)} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="dueDate" className={styles.label}>Due Date</label>
          <input id="dueDate" type="date" className={styles.input} value={dueDate} onChange={e => setDueDate(e.target.value)} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="state" className={styles.label}>State</label>
          <select id="state" className={styles.select} value={state} onChange={e => setState(Number(e.target.value) as 0|1|2)}>
            <option value={0}>To Do</option>
            <option value={1}>In Progress</option>
            <option value={2}>Done</option>
          </select>
        </div>

        <button className={styles.button} type="submit">{submitLabel}</button>
      </form>
    </div>
  );
};