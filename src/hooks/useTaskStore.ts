import { Task, TaskData, TaskStatus } from "@/lib/types";
import { useState } from "react";
import { uid } from "@/lib/utils";

const MOCK_TASKS: TaskData = {
  "2026-07-04": [
    { id: "1", text: "Task 1", status: "completed" },
    { id: "2", text: "Task 2", status: "pending" },
    { id: "3", text: "Task 3", status: "failed" },
    { id: "4", text: "Task 4", status: "pending" },
  ],
};

export default function useTaskStore(dayKey: string) {
  const [data, setData] = useState<TaskData>(MOCK_TASKS);
  const tasks = data[dayKey] ?? [];

  function addTask(text: string) {
    const value = text.trim();
    if (!value) return;

    setData((prev) => ({
      ...prev,
      [dayKey]: [
        ...(prev[dayKey] ?? []),
        { id: uid(), text: value, status: "pending" },
      ],
    }));
  }

  function markTask(id: string, status: TaskStatus) {
    setData((prev) => ({
      ...prev,
      [dayKey]: (prev[dayKey] ?? []).map((task) =>
        task.id === id ? { ...task, status } : task,
      ),
    }));
  }

  function deleteTask(id: string) {
    setData((prev) => ({
      ...prev,
      [dayKey]: (prev[dayKey] ?? []).filter((task) => task.id !== id),
    }));
  }

  function editTask(id: string, text: string) {
    const value = text.trim();
    if (!value) return;

    setData((prev) => ({
      ...prev,
      [dayKey]: (prev[dayKey] ?? []).map((task) =>
        task.id === id ? { ...task, text } : task,
      ),
    }));
  }

  return { tasks, addTask, markTask, deleteTask, editTask };
}
