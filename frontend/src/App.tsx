import React from "react";
import { AppRouter } from "./router/AppRouter";
import { TaskProvider } from "./context/TaskContext";


export const App: React.FC = () => {
  return (
    <TaskProvider>
      <AppRouter />
    </TaskProvider>
  );
};