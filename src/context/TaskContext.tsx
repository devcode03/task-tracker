'use client'

import { createContext, useContext, useState } from 'react'
import type { TaskData, TaskStatus } from '@/lib/types'
import { uid } from '@/lib/utils'

const MOCK_TASKS: TaskData = {
    "2026-07-04": [
        { id: "1", text: "Task 1", status: "completed" },
        { id: "2", text: "Task 2", status: "pending" },
        { id: "3", text: "Task 3", status: "failed" },
        { id: "4", text: "Task 4", status: "pending" },
    ],
};
type TaskContextValue = {
    data: TaskData;
    addTask: (dayKey: string, text: string) => void;
    markTask: (dayKey: string, id: string, status: TaskStatus) => void;
    deleteTask: (dayKey: string, id: string) => void;
    editTask: (dayKey: string, id: string, text: string) => void;
}

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskStoreProvider({ children }: { children: React.ReactNode }) {

    const [data, setData] = useState<TaskData>(MOCK_TASKS);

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
                task.id === id ? { ...task, text } : task,
            ),
        }));
    }
    return (
        <TaskContext.Provider value={{ data, addTask, deleteTask, markTask, editTask }}>
            {children}
        </TaskContext.Provider>
    )

}
export function useTaskContext() {
    const ctx = useContext(TaskContext)
    if (!ctx) throw new Error('useTaskContext must be used inside TaskStoreProvider');
    return ctx;
}