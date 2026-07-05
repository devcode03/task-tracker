"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { TaskData, TaskStatus } from "@/lib/types";
import { todayKey, uid } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

type TaskContextValue = {
  data: TaskData;
  addTask: (dayKey: string, text: string) => void;
  markTask: (dayKey: string, id: string, status: TaskStatus) => void;
  deleteTask: (dayKey: string, id: string) => void;
  editTask: (dayKey: string, id: string, text: string) => void;
};

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskStoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<TaskData>();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function fetchTasks() {
      const { data: rows, error } = await supabase
        .from("tasks")
        .select("*")
        .order("created_at", { ascending: true });

      if (error || !rows) {
        setLoaded(true);
        return;
      }

      const shaped: TaskData = {};
      for (const row of rows) {
        const key = row.day_key as string;
        if (!shaped[key]) shaped[key] = [];
        shaped[key].push({
          id: row.id,
          text: row.text,
          status: row.status as TaskStatus,
        });
      }

      const todayStr = todayKey();
      for (const [key, tasks] of Object.entries(shaped)) {
        if (key < todayStr) {
          shaped[key] = tasks.map((t) =>
            t.status === "pending" ? { ...t, status: "failed" as const } : t,
          );
        }
      }
      setData(shaped);
      setLoaded(true);
    }
    fetchTasks();
  }, []);

  async function addTask(dayKey: string, text: string) {
    const value = text.trim();
    if (!value) return;

    const newId = uid();

    setData((prev) => ({
      ...prev,
      [dayKey]: [
        ...(prev?.[dayKey] ?? []),
        { id: newId, text: value, status: "pending" },
      ],
    }));

    await supabase.from("tasks").insert({
      id: newId,
      day_key: dayKey,
      text: value,
      status: "pending",
    });
  }

  async function markTask(dayKey: string, id: string, status: TaskStatus) {
    setData((prev) => ({
      ...prev,
      [dayKey]: (prev?.[dayKey] ?? []).map((task) =>
        task.id === id ? { ...task, status } : task,
      ),
    }));

    await supabase.from("tasks").update({ status }).eq("id", id);
  }

  async function deleteTask(dayKey: string, id: string) {
    setData((prev) => ({
      ...prev,
      [dayKey]: (prev?.[dayKey] ?? []).filter((task) => task.id !== id),
    }));

    await supabase.from("tasks").delete().eq("id", id);
  }

  async function editTask(dayKey: string, id: string, text: string) {
    const value = text.trim();
    if (!value) return;

    setData((prev) => ({
      ...prev,
      [dayKey]: (prev?.[dayKey] ?? []).map((task) =>
        task.id === id ? { ...task, text: value } : task,
      ),
    }));

    await supabase.from("tasks").update({ text: value }).eq("id", id);
  }
  return (
    <TaskContext.Provider
      value={{ data: data ?? {}, addTask, deleteTask, markTask, editTask }}
    >
      {loaded ? (
        children
      ) : (
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-10 h-10 rounded-full border-2 border-[var(--br)] border-t-[var(--ac)] animate-spin" />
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
