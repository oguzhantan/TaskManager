// src/router/AppRouter.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TaskList from "../pages/TaskList/TaskList";
import { CreateTask } from "../pages/CreateTask";
import { UpdateTask } from "../pages/UpdateTask";
import { Navbar } from "../components/Navbar";

// AppRouter now renders pages directly. Pages handle their own data fetching.
export const AppRouter: React.FC = () => {
  const noop = () => {};

  return (
    <Router>
      <Navbar />
      <div style={{ width: "100%", maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/create" element={<CreateTask onCreate={noop} />} />
          <Route path="/tasks/update/:id" element={<UpdateTask onUpdate={noop} />} />
        </Routes>
      </div>
    </Router>
  );
};
