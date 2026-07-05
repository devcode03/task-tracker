"use client";

import WeekChart from "@/components/stats/WeekCharts";
import { ChL, ChR } from "@/components/ui/Icons";
import { useTaskContext } from "@/context/TaskContext";
import { fmt, todayKey } from "@/lib/utils";
import { useState } from "react";

export default function StatsPage() {
  const { data } = useTaskContext();
  const todayStr = todayKey();
  const [wkOffset, setWkOffset] = useState(0);

  function getWkD() {
    const now = new Date();
    const mon = new Date(now);
    mon.setDate(now.getDate() - ((now.getDay() + 6) % 7) + wkOffset * 7);

    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(mon);
      d.setDate(d.getDate() + i);
      const key = fmt(d);
      const dayTasks = data[key] ?? [];
      return {
        day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
        date: d.getDate(),
        key,
        completed: dayTasks.filter((t) => t.status === "completed").length,
        failed: dayTasks.filter((t) => t.status === "failed").length,
        total: dayTasks.length,
        isToday: key === todayStr,
        isFuture: key > todayStr,
      };
    });
  }

  const weekData = getWkD();

  const toCompleted = weekData.reduce((s, d) => s + d.completed, 0);
  const toFailed = weekData.reduce((s, d) => s + d.failed, 0);
  const toAll = weekData.reduce((s, d) => s + d.total, 0);
  const rate = toAll > 0 ? Math.round((toCompleted / toAll) * 100) : 0;

  const wkLabel =
    wkOffset === 0
      ? "This Week"
      : wkOffset === -1
        ? "Last Week"
        : `Week of ${weekData[0].day} ${weekData[0].date}`;

  return (
    <main className="pb-20">
      <div className="pt-14 px-6 pb-6 flex items-center justify-between">
        <div>
          <h1 className="[font-family:var(--fd)] text-5xl font-bold">
            Analytics
          </h1>
          <p className="text-[11px] [font-family:var(--fm)] text-(--ac) tracking-widest mt-2 uppercase">
            {wkLabel}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            className="w-8 h-8 rounded-lg shrink-0 text-(--tx2) border-(--tx3) bg-(--s2) flex items-center justify-center "
            onClick={() => setWkOffset(wkOffset - 1)}
          >
            <ChL />
          </button>
          <button
            className="w-8 h-8 rounded-lg shrink-0 text-(--tx2) border-(--tx3) bg-(--s2) flex items-center justify-center "
            onClick={() => setWkOffset(wkOffset + 1)}
          >
            <ChR />
          </button>
        </div>
      </div>
      <div className="flex gap-3 px-4 pb-5">
        <SummaryCard value={toCompleted} label="Done" color="var(--co)" />
        <SummaryCard value={toFailed} label="Failed" color="var(--fa)" />
        <SummaryCard value={`${rate}%`} label="Rate" color="var(--ac)" />
      </div>

      {/* Chart */}
      <WeekChart data={weekData} />

      <div className="px-4 mt-4">
        <p className="text-[10px] font-[family-name:var(--fm)] tracking-widest uppercase text-[var(--tx3)] mb-3">
          Day by Day
        </p>

        {weekData.map((d, i) => {
          const pct = d.total > 0 ? (d.completed / d.total) * 100 : 0;
          return (
            <div
              key={i}
              className="flex items-center gap-3 mb-3"
              style={{ opacity: d.isFuture ? 0.45 : 1 }}
            >
              {/* Day label */}
              <span
                className={`text-xs font-[family-name:var(--fm)] w-8 flex-shrink-0 ${d.isToday ? "text-[var(--ac)] font-semibold" : "text-[var(--tx2)]"}`}
              >
                {d.day}
              </span>

              {/* Progress bar track */}
              <div className="flex-1 h-1.5 bg-[var(--s3)] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${pct}%`,
                    background:
                      pct === 100
                        ? "var(--co)"
                        : "linear-gradient(90deg, var(--co), var(--ac))",
                  }}
                />
              </div>

              {/* Count */}
              <span className="text-[11px] font-[family-name:var(--fm)] text-[var(--tx3)] flex-shrink-0 w-8 text-right">
                {d.completed}/{d.total}
              </span>
            </div>
          );
        })}
      </div>
    </main>
  );
}
function SummaryCard({
  value,
  label,
  color,
}: {
  value: number | string;
  label: string;
  color: string;
}) {
  return (
    <div className="flex-1 border border-(--br) bg-(--s1) rounded-2xl text-center p-4">
      <div
        className="text-2xl [font-family:var(--fm)] font-medium "
        style={{ color }}
      >
        {value}
      </div>
      <div className="text-[10px] font-medium tracking-widest uppercase text-(--tx3) mt-1">
        {label}
      </div>
    </div>
  );
}
