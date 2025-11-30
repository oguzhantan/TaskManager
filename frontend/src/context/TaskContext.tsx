import React, { createContext, useContext, useReducer, useEffect } from "react";
import type { ReactNode } from "react";
import type { TaskItem, TaskCreateDto } from "../types/task";
import { taskService } from "../services/taskService";

interface TaskState {
  tasks: TaskItem[];
  loading: boolean;
}

type Action =
  | { type: "SET_TASKS"; payload: TaskItem[] }
  | { type: "ADD_TASK"; payload: TaskItem }
  | { type: "UPDATE_TASK"; payload: TaskItem }
  | { type: "DELETE_TASK"; payload: number };

const initialState: TaskState = {
  tasks: [],
  loading: true,
};

function taskReducer(state: TaskState, action: Action): TaskState {
  switch (action.type) {
    case "SET_TASKS":
      return { ...state, tasks: action.payload, loading: false };
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.payload] };
    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map(t => t.id === action.payload.id ? action.payload : t),
      };
    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
    default:
      return state;
  }
}

const TaskContext = createContext<{
  state: TaskState;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // --- İlk yükleme: tasks fetch ---
  useEffect(() => {
    let mounted = true;
    taskService.getAll().then(tasks => {
      if (mounted) dispatch({ type: "SET_TASKS", payload: tasks });
    }).catch(err => {
      console.error("Task fetch failed:", err);
      if (mounted) dispatch({ type: "SET_TASKS", payload: [] }); // fallback
    });
    return () => { mounted = false; }
  }, []);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);

export const createTask = async (data: TaskCreateDto, dispatch: React.Dispatch<Action>) => {
  const created = await taskService.create(data);
  dispatch({ type: "ADD_TASK", payload: created });
  return created;
};
