"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { TaskData, TaskStatus } from "@/lib/types";
import { uid } from "@/lib/utils";
import { useSession } from "next-auth/react";
import Loader from "@/components/ui/Loader";

type TaskContextValue = {
  data: TaskData;
  isLoading: boolean;
  userId: string | null;
  addTask: (dayKey: string, text: string) => Promise<void>;
  markTask: (dayKey: string, id: string, status: TaskStatus) => Promise<void>;
  deleteTask: (dayKey: string, id: string) => Promise<void>;
  editTask: (dayKey: string, id: string, text: string) => Promise<void>;
};

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskStoreProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const userId = session?.user?.id ?? null;

  const [data, setData] = useState<TaskData>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "loading") return;

    async function fetchTasks() {
      if (!userId) {
        setData({});
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const res = await fetch(`/api/tasks?userId=${userId}`);
        const json = await res.json();
        setData(json.data ?? {});
      } catch {
        setData({});
      } finally {
        setIsLoading(false);
      }
    }
    fetchTasks();
  }, [userId, status]);

  async function addTask(dayKey: string, text: string) {
    const value = text.trim();
    if (!value) return;

    const newTask = { id: uid(), text: value, status: "pending" as const };

    setData((prev) => ({
      ...(prev ?? {}),
      [dayKey]: [...((prev ?? {})[dayKey] ?? []), newTask],
    }));

    const res = await fetchWithAuth("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, dayKey, task: newTask }),
    });
    if (!res.ok) {
      setData((prev) => ({
        ...(prev ?? {}),
        [dayKey]: [
          ...((prev ?? {})[dayKey] ?? []).filter((t) => t.id !== newTask.id),
        ],
      }));
    }
  }

  async function markTask(dayKey: string, id: string, status: TaskStatus) {
    const prevTask = data?.[dayKey]?.find((t) => t.id === id);

    setData((prev) => ({
      ...prev,
      [dayKey]: (prev?.[dayKey] ?? []).map((task) =>
        task.id === id ? { ...task, status } : task,
      ),
    }));

    const res = await fetchWithAuth("/api/tasks", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, dayKey, id, updates: { status } }),
    });

    if (!res.ok && prevTask) {
      setData((prev) => ({
        ...prev,
        [dayKey]: (prev?.[dayKey] ?? []).map((task) =>
          task.id === id ? { ...task, status: prevTask.status } : task,
        ),
      }));
    }
  }

  async function deleteTask(dayKey: string, id: string) {
    const prevTask = data?.[dayKey]?.find((t) => t.id === id);
    const prevIndex = data?.[dayKey]?.findIndex((t) => t.id === id) ?? -1;

    setData((prev) => ({
      ...prev,
      [dayKey]: (prev?.[dayKey] ?? []).filter((task) => task.id !== id),
    }));

    const res = await fetchWithAuth("/api/tasks", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, dayKey, id }),
    });

    if (!res.ok && prevTask) {
      setData((prev) => {
        const list = [...(prev?.[dayKey] ?? [])];
        list.splice(prevIndex, 0, prevTask);
        return { ...prev, [dayKey]: list };
      });
    }
  }

  async function editTask(dayKey: string, id: string, text: string) {
    const value = text.trim();
    if (!value) return;

    const prevText = data?.[dayKey]?.find((t) => t.id === id)?.text;

    setData((prev) => ({
      ...prev,
      [dayKey]: (prev?.[dayKey] ?? []).map((task) =>
        task.id === id ? { ...task, text: value } : task,
      ),
    }));

    const res = await fetchWithAuth("/api/tasks", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, dayKey, id, updates: { text: value } }),
    });

    if (!res.ok && prevText !== undefined) {
      setData((prev) => ({
        ...prev,
        [dayKey]: (prev?.[dayKey] ?? []).map((task) =>
          task.id === id ? { ...task, text: prevText } : task,
        ),
      }));
    }
  }
  return (
    <TaskContext.Provider
      value={{
        data: data ?? {},
        isLoading,
        userId,
        addTask,
        deleteTask,
        markTask,
        editTask,
      }}
    >
      {isLoading ? <Loader isLoading={isLoading} /> : children}
    </TaskContext.Provider>
  );
}
export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx)
    throw new Error("useTaskContext must be used inside TaskStoreProvider");
  return ctx;
}

async function fetchWithAuth(
  url: string,
  options: RequestInit,
): Promise<Response> {
  const res = await fetch(url, options);
  if (res.status === 401) {
    window.location.href = "/auth/signin";
    throw new Error("Unauthorized");
  }
  return res;
}
