"use client";

import { ChL, ChR } from "@/components/ui/Icons";
import { useTaskContext } from "@/context/TaskContext";
import { fmt, MONTHS, todayKey } from "@/lib/utils";
import { useState } from "react";
import DayPanel from "./DayPanel";

export default function CalendarPage() {
  const { data } = useTaskContext();
  const todayStr = todayKey();

  const [calMonth, setCalMonth] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });

  const [selectedDate, setSelectedDate] = useState(todayStr);

  const today = new Date();
  const isCurrentMonth =
    calMonth.getMonth() === today.getMonth() &&
    calMonth.getFullYear() === today.getFullYear();

  function goToToday() {
    const d = new Date();
    d.setDate(1);
    setCalMonth(d);
    setSelectedDate(todayStr);
  }

  function handleNextMonth() {
    const d = new Date(calMonth);
    d.setMonth(d.getMonth() + 1);
    setCalMonth(d);
  }
  function handlePrevMonth() {
    const d = new Date(calMonth);
    d.setMonth(d.getMonth() - 1);
    setCalMonth(d);
  }

  function getCalendarCells() {
    const year = calMonth.getFullYear();
    const month = calMonth.getMonth();
    const firstDayOfTheWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ d: number; key: string } | null> = [];

    for (let i = 0; i < firstDayOfTheWeek; i++) cells.push(null);

    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ d, key: fmt(new Date(year, month, d)) });
    }
    return cells;
  }

  return (
    <main className="pb-20">
      <div className="pt-14 px-6 py-6 flex items-center justify-between">
        <div>
          <h1 className=" text-3xl font-semibold [font-family:var(--fd)] ">
            {MONTHS[calMonth.getMonth()]}
            <span className="text-(--tx3) ml-2 ">{calMonth.getFullYear()}</span>
          </h1>
        </div>
        <div className="flex gap-2">
          {!isCurrentMonth && (
            <button
              onClick={goToToday}
              className="w-15 h-8 rounded-lg shrink-0 text-(--tx2) text-sm border-(--tx3) bg-(--s2) flex items-center justify-center px-2"
            >
              Today
            </button>
          )}
          <button
            className="w-8 h-8 rounded-lg shrink-0 text-(--tx2) border-(--tx3) bg-(--s2) flex items-center justify-center "
            onClick={() => handlePrevMonth()}
          >
            <ChL />
          </button>
          <button
            className="w-8 h-8 rounded-lg shrink-0 text-(--tx2) border-(--tx3) bg-(--s2) flex items-center justify-center "
            onClick={() => handleNextMonth()}
          >
            <ChR />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 px-4 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div
            key={d}
            className="text-center text-[10px] [font-family:var(--fm)] text-(--tx3) tracking-widest uppercase py-1"
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 px-4">
        {getCalendarCells().map((cell, i) => {
          if (!cell) return <div key={`e${i}`} />;

          const { d, key } = cell;
          const dayTasks = data[key] ?? [];
          const hasComp = dayTasks.some((t) => t.status === "completed");
          const hasFail = dayTasks.some((t) => t.status === "failed");
          const hasPend = dayTasks.some((t) => t.status === "pending");
          const istoday = key === todayStr;
          const isSel = key === selectedDate;
          return (
            <div
              key={key}
              onClick={() => setSelectedDate(key)}
              className={`aspect-square flex flex-col items-center justify-center rounded-xl cursor-pointer gap-1 transition-colors border 
                            ${
                              istoday
                                ? "border-(--ac) bg-(--acd)"
                                : isSel
                                  ? "border-(--br2) bg-(--s2)"
                                  : "border-transparent hover:bg-(--s2)"
                            }`}
            >
              <span
                className={`text-[13px] font-[(--fm)] leading-none
                                 ${istoday ? "text-(--ac)" : "text-(--tx)"} `}
              >
                {d}
              </span>
              {dayTasks.length > 0 && (
                <div className="flex gap-[3px]">
                  {hasComp && (
                    <div className="w-1 h-1 rounded-full bg-(--co)" />
                  )}
                  {hasFail && (
                    <div className="w-1 h-1 rounded-full bg-(--fa)" />
                  )}
                  {hasPend && (
                    <div className="w-1 h-1 rounded-full bg-(--tx3)" />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {selectedDate && <DayPanel selDay={selectedDate} todayStr={todayStr} />}
    </main>
  );
}
