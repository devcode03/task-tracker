"use client";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type WeekDay = {
  day: string;
  date: number;
  completed: number;
  failed: number;
  total: number;
  isToday: boolean;
  isFuture: boolean;
};
type WeekChartProps = {
  data: WeekDay[];
};

type PayloadItem = {
  dataKey: string;
  fill: string;
  value: number;
};

type CustomTooltipProps = {
  active?: boolean;
  payload?: Array<PayloadItem & { payload: WeekDay }>;
  label?: string;
};

export default function WeekChart({ data }: WeekChartProps) {
  return (
    <div className="mx-4 bg-(--s1) border border-(--br) rounded-2xl p-5">
      <p
        className="text-[10px] font-(family-name:--fm) tracking-widest 
    uppercase text-(--tx3) mb-4"
      >
        Daily completion
      </p>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barSize={26} barGap={4}>
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{
              fill: "rgba(226,221,212,0.4)",
              fontSize: 11,
              fontFamily: "var(--fm)",
            }}
          />
          <YAxis hide />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "rgba(255,255,255,0.03)" }}
            contentStyle={{ backgroundColor: "transparent", border: "none" }}
          />

          {/* Completed — bottom of stack */}
          <Bar
            dataKey="completed"
            stackId="a"
            name="completed"
            radius={[0, 0, 4, 4]}
          >
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={
                  entry.isFuture
                    ? "rgba(45,212,160,0.25)"
                    : "rgba(45,212,160,0.65)"
                }
              />
            ))}
          </Bar>

          {/* Failed — top of stack */}
          <Bar dataKey="failed" stackId="a" name="failed" radius={[6, 6, 0, 0]}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={
                  entry.isFuture
                    ? "rgba(255,107,107,0.25)"
                    : "rgba(255,107,107,0.65)"
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex gap-4 justify-center mt-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-sm bg-(--co)" />
          <span className="text-[11px] text-(--tx3) font-(family-name:--fm)">
            Completed
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-sm bg-(--fa)" />
          <span className="text-[11px] text-(--tx3) font-(family-name:--fm)">
            Failed
          </span>
        </div>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const p = payload[0]?.payload;

  return (
    <div
      className="bg-(--s2) border border-(--br2)
      rounded-xl px-3 py-2 text-sm font-(family-name:--fm)"
    >
      <p className="text-[10px] text-(--tx3) uppercase tracking-widest mb-1">
        {label} · {p?.date}
      </p>
      {payload.map((x) => (
        <div key={x.dataKey} className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: x.fill }}
          />
          <span className="text-xs text-(--tx)">
            {x.value} {x.dataKey}
          </span>
        </div>
      ))}
      <p className="text-[10px] text-(--tx3) mt-1 border-t border-(--br) pt-1">
        {p?.total} total
      </p>
    </div>
  );
}
