"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { TaskData, TaskStatus } from "@/lib/types";
import { todayKey, uid } from "@/lib/utils";

const MOCK_TASKS: TaskData = {
  "2026-07-04": [
    { id: "y1", text: "Review yesterday's notes", status: "completed" },
    { id: "y2", text: "Plan today's priorities", status: "completed" },
    { id: "y3", text: "Clear inbox", status: "failed" },
  ],
  "2026-07-05": [
    { id: "t1", text: "Finish dashboard UI", status: "completed" },
    { id: "t2", text: "Write unit tests", status: "pending" },
    { id: "t3", text: "Refactor task card styles", status: "pending" },
    { id: "t4", text: "Deploy preview build", status: "failed" },
  ],
  "2026-07-06": [
    { id: "tm1", text: "Prepare sprint backlog", status: "pending" },
    { id: "tm2", text: "Sync with design", status: "pending" },
    { id: "tm3", text: "Polish animation timing", status: "completed" },
  ],
  "2026-07-07": [
    { id: "f1", text: "Release v1.1.0", status: "pending" },
    { id: "f2", text: "Monitor error logs", status: "pending" },
  ],
  "2026-07-08": [
    { id: "a1", text: "Task 1", status: "completed" },
    { id: "a2", text: "Task 2", status: "pending" },
    { id: "a3", text: "Task 3", status: "failed" },
    { id: "a4", text: "Task 4", status: "pending" },
  ],
};
type TaskContextValue = {
  data: TaskData;
  addTask: (dayKey: string, text: string) => void;
  markTask: (dayKey: string, id: string, status: TaskStatus) => void;
  deleteTask: (dayKey: string, id: string) => void;
  editTask: (dayKey: string, id: string, text: string) => void;
};
const STORAGE_KEY = "LuffyZoro@03";
const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskStoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<TaskData>(MOCK_TASKS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setData(parsed);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {}
  }, [data, loaded]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const raw: TaskData = saved ? JSON.parse(saved) : MOCK_TASKS;

      // Auto-fail: any past pending task becomes failed
      const todayStr = todayKey();
      const processed: TaskData = {};

      for (const [key, tasks] of Object.entries(raw)) {
        if (key < todayStr) {
          // past day — fail all pending
          processed[key] = tasks.map((t) =>
            t.status === "pending" ? { ...t, status: "failed" as const } : t,
          );
        } else {
          processed[key] = tasks;
        }
      }

      setData(processed);
    } catch {
      setData(MOCK_TASKS);
    }
    setLoaded(true);
  }, []);

  function addTask(dayKey: string, text: string) {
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

  function markTask(dayKey: string, id: string, status: TaskStatus) {
    setData((prev) => ({
      ...prev,
      [dayKey]: (prev[dayKey] ?? []).map((task) =>
        task.id === id ? { ...task, status } : task,
      ),
    }));
  }

  function deleteTask(dayKey: string, id: string) {
    setData((prev) => ({
      ...prev,
      [dayKey]: (prev[dayKey] ?? []).filter((task) => task.id !== id),
    }));
  }

  function editTask(dayKey: string, id: string, text: string) {
    const value = text.trim();
    if (!value) return;

    setData((prev) => ({
      ...prev,
      [dayKey]: (prev[dayKey] ?? []).map((task) =>
        task.id === id ? { ...task, text: value } : task,
      ),
    }));
  }
  return (
    <TaskContext.Provider
      value={{ data, addTask, deleteTask, markTask, editTask }}
    >
      {loaded ? (
        children
      ) : (
        <div className="flex items-center justify-center min-h-screen">
          <div
            className="w-10 h-10 rounded-full border-2 
      border-[var(--br)] border-t-[var(--ac)]
      animate-spin"
          />
        </div>
      )}
    </TaskContext.Provider>
  );
}
export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx)
    throw new Error("useTaskContext must be used inside TaskStoreProvider");
  return ctx;
}
