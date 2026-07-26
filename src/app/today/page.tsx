"use client";

import TaskItem from "@/components/tasks/TaskItem";

import ProgressRing from "@/components/ui/ProgressRing";
import StatPills from "@/components/ui/StatPills";
import { formatDateLabel, todayKey } from "@/lib/utils";
import AddTask from "@/components/tasks/AddTask";
import { useTaskContext } from "@/context/TaskContext";
import Loader from "@/components/ui/Loader";

export default function TodayPage() {
  const key = todayKey();
  const { data, addTask, isLoading, markTask, deleteTask, editTask } =
    useTaskContext();
  const tasks = data[key] ?? [];
  const { dayFull, num, month, year } = formatDateLabel(key);
  const completed = tasks.filter((t) => t.status === "completed").length;
  const failed = tasks.filter((t) => t.status === "failed").length;
  const pending = tasks.filter((t) => t.status === "pending").length;
  return (
    <div>
      <Loader isLoading={isLoading} />
      <div className="pt-14 px-6 pb-4 relative">
        <p className="[font-family:var(--fm)] text-(--ac) text-xs tracking-widest uppercase">
          {key}
        </p>
        <h1 className="text-5xl [font-family:var(--fd)] font-semibold leading-none tracking-tight">
          {dayFull}
        </h1>
        <p className="text-sm text-(--tx2) font-light mt-1">
          {month} {num}, {year}
        </p>
        <div className="absolute top-14 right-6 flex flex-col items-center gap-1">
          <ProgressRing done={completed} total={tasks.length} />
          <span className="text-[10px] text-(--tx2) [font-family:var(--fm)] tracking-wider">
            today
          </span>
        </div>
      </div>
      <StatPills completed={completed} failed={failed} pending={pending} />
      <section className="px-4 flex flex-col gap-2 mt-2">
        <p className="uppercase text-(--tx2) text-[10px] [font-family:var(--fm)] tracking-wider">
          Tasks for today
        </p>
        {tasks.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-(--tx3) text-sm italic ">
              No Tasks Yet ── start planning your day
            </p>
            <p className="text-(--tx3) text-2xl mt-2">✨</p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskItem
              canMark={true}
              key={task.id}
              task={task}
              onMark={(id, status) => markTask(key, id, status)}
              onDelete={(id) => deleteTask(key, id)}
              onEdit={(id, text) => editTask(key, id, text)}
            />
          ))
        )}
      </section>
      <AddTask
        placeHolder="What do you want to accomplish?"
        onAdd={(text) => addTask(key, text)}
      />
    </div>
  );
}
