import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TaskForm } from "./TaskForm";
import type { TaskItem } from "../../types/task";

describe("TaskForm Component", () => {
  const mockSubmit = jest.fn();

  beforeEach(() => {
    mockSubmit.mockClear();
    mockSubmit.mockResolvedValue(undefined);
  });

  it("renders form fields correctly", () => {
    render(<TaskForm submitLabel="Create Task" onSubmit={mockSubmit} />);

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/due date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/state/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /create task/i })).toBeInTheDocument();
  });

  it("calls onSubmit with correct data", async () => {
    const user = userEvent.setup();
    render(<TaskForm submitLabel="Create Task" onSubmit={mockSubmit} />);

    const titleInput = screen.getByLabelText(/title/i);
    const descInput = screen.getByLabelText(/description/i);
    const dateInput = screen.getByLabelText(/due date/i);
    const stateSelect = screen.getByLabelText(/state/i);
    const submitButton = screen.getByRole("button", { name: /create task/i });

    // userEvent daha gerçekçi kullanıcı etkileşimi sağlar
    await user.type(titleInput, "Test Title");
    await user.type(descInput, "Test Description");
    await user.type(dateInput, "2025-12-31");
    await user.selectOptions(stateSelect, "1");
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledTimes(1);
    });

    expect(mockSubmit).toHaveBeenCalledWith({
      title: "Test Title",
      description: "Test Description",
      dueDate: "2025-12-31",
      state: 1,
    });
  });

  it("renders initialTask values if provided", () => {
    const initialTask: TaskItem = {
      id: 10,  // Change from "10" to 10
      title: "Initial Title",
      description: "Initial Desc",
      dueDate: "2025-11-30T00:00:00.000Z",
      state: 2,
      createdAt: "2025-01-01T00:00:00.000Z",
      updatedAt: "2025-01-01T00:00:00.000Z",
    };

    render(
      <TaskForm
        submitLabel="Update Task"
        onSubmit={mockSubmit}
        initialTask={initialTask}
      />
    );

    expect(screen.getByDisplayValue("Initial Title")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Initial Desc")).toBeInTheDocument();
    expect(screen.getByDisplayValue("2025-11-30")).toBeInTheDocument();
    
    const stateSelect = screen.getByLabelText(/state/i) as HTMLSelectElement;
    expect(stateSelect.value).toBe("2");
  });

  it("updates form fields when user types", async () => {
    const user = userEvent.setup();
    render(<TaskForm submitLabel="Create Task" onSubmit={mockSubmit} />);

    const titleInput = screen.getByLabelText(/title/i) as HTMLInputElement;
    
    await user.type(titleInput, "New Task");
    
    expect(titleInput.value).toBe("New Task");
  });

  it("prevents form submission when required fields are empty", async () => {
    const user = userEvent.setup();
    render(<TaskForm submitLabel="Create Task" onSubmit={mockSubmit} />);

    const submitButton = screen.getByRole("button", { name: /create task/i });
    
    await user.click(submitButton);

    // HTML5 validation nedeniyle submit çağrılmamalı
    expect(mockSubmit).not.toHaveBeenCalled();
  });
});