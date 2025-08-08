import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import type { MonthSales } from "../data/sales";

type Props = {
  data: MonthSales[];
  chartType: "bar" | "line" | "pie";
  year: 2024 | 2023 | 2022;
  threshold?: number;
};

const COLORS = ["#4f46e5", "#06b6d4", "#f97316", "#10b981", "#ef4444", "#f59e0b"];

export default function SalesChart({ data, chartType, year, threshold = 0 }: Props) {
  // select key
  const key = year === 2024 ? "sales2024" : year === 2023 ? "sales2023" : "sales2022";

  // filtered data according to threshold
  const filtered = data.filter((d) => (d as any)[key] >= threshold);

  if (chartType === "bar") {
    return (
      <div style={{ width: "100%", height: 400 }}>
        <ResponsiveContainer>
          <BarChart data={filtered}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey={key} fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (chartType === "line") {
    return (
      <div style={{ width: "100%", height: 400 }}>
        <ResponsiveContainer>
          <LineChart data={filtered}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey={key} stroke="#06b6d4" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  // pie chart - aggregate per month (for the year)
  const pieData = filtered.map((d) => ({ name: d.month, value: (d as any)[key] }));

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={140} label>
            {pieData.map((_, idx) => (
              <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
