import axiosClient from "../api/axiosClient";
import type { TaskItem } from "../types/task";

const basePath = "/tasks";

export const taskService = {
  getAll: async (): Promise<TaskItem[]> => {
    const response = await axiosClient.get<TaskItem[]>(basePath);
    return response.data;
  },
  getById: async (id: number): Promise<TaskItem> => {
    const response = await axiosClient.get<TaskItem>(`${basePath}/${id}`);
    return response.data;
  },
  create: async (data: Omit<TaskItem, "id" | "createdAt" | "updatedAt">): Promise<TaskItem> => {
    const response = await axiosClient.post<TaskItem>(basePath, data);
    return response.data;
  },
  update: async (id: number, data: Partial<TaskItem>): Promise<void> => {
    await axiosClient.put(`${basePath}/${id}`, data);
  },
  delete: async (id: number): Promise<void> => {
    await axiosClient.delete(`${basePath}/${id}`);
  }
};
