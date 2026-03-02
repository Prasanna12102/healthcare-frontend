import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", patients: 24 },
  { day: "Tue", patients: 32 },
  { day: "Wed", patients: 28 },
  { day: "Thu", patients: 38 },
  { day: "Fri", patients: 30 },
  { day: "Sat", patients: 15 },
  { day: "Sun", patients: 8 },
];

const WeeklyChart = () => {
  return (
    <div className="glass-card rounded-xl p-6 animate-fade-up" style={{ animationDelay: "400ms" }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold font-heading text-foreground">Weekly Overview</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Patient visits this week</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-bold text-foreground">175</span>
          <span className="text-xs font-semibold text-success bg-success/10 px-2 py-0.5 rounded-full">+12%</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
          />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Bar
            dataKey="patients"
            fill="hsl(var(--accent))"
            radius={[6, 6, 0, 0]}
            barSize={32}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeeklyChart;
