"use client";

import AddTask from "@/components/tasks/AddTask";
import TaskItem from "@/components/tasks/TaskItem";
import { useTaskContext } from "@/context/TaskContext";
import { formatDateLabel } from "@/lib/utils";

type DayPanelProps = {
  selDay: string;
  todayStr: string;
};

export default function DayPanel({ selDay, todayStr }: DayPanelProps) {
  const { data, addTask, markTask, deleteTask, editTask } = useTaskContext();

  const selTasks = data[selDay] ?? [];
  const selDone = selTasks.filter((t) => t.status === "completed").length;
  const selLabel = formatDateLabel(selDay);
  const isFuture = selDay > todayStr;
  const isToday = selDay === todayStr;

  return (
    <div className="mx-4 mt-3 bg-(--s1) border border-(--br) rounded-2xl p-4">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-[family-name:var(--fd)] font-semibold">
            {selLabel.dayFull}, {selLabel.month} {selLabel.num}
          </h2>
          <p className="text-[11px] font-[family-name:var(--fm)]  uppercase mt-1 text-(--tx3) tracking-widest">
            {isToday
              ? "Today"
              : isFuture
                ? "Upcoming"
                : `Past · ${selDone}/${selTasks.length}`}
          </p>
        </div>
        <span className="text-[11px] rounded-full font-[family-name:var(--fm)] bg-(--s3) text-(--tx2) px-3 py-1">
          {selTasks.length} task{selTasks.length !== 1 ? "s" : ""}
        </span>
      </div>
      <div className="flex flex-col gap-2 pb-2">
        {selTasks.length === 0 && (
          <p className="text-center text-(--tx3) text-sm py-4 italic">
            No tasks for this day
          </p>
        )}
        {selTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={(id) => deleteTask(selDay, id)}
            onEdit={(id, text) => editTask(selDay, id, text)}
            onMark={(id, status) => markTask(selDay, id, status)}
            canMark={!isFuture}
          />
        ))}
      </div>
      <AddTask
        placeHolder="Add Task..."
        onAdd={(text) => addTask(selDay, text)}
      />
    </div>
  );
}
