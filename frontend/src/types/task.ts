export interface TaskItem {
  id: number;
  title: string;
  description: string;
  state: 0 | 1 | 2; // 0: To Do, 1: In Progress, 2: Done
  dueDate: string;  // ISO string
  createdAt: string;
  updatedAt: string | null;
}

export interface TaskCreateDto {
  title: string;
  description: string;
  dueDate: string;
  state: 0 | 1 | 2;
}