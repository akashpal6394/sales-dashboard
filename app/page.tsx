"use client";

import React, { useState } from "react";
import SalesChart from "../components/SalesChart";
import ChartSwitcher from "../components/ChartSwitcher";
import FilterInput from "../components/FilterInput";
import { monthlySales } from "../data/sales";

export default function DashboardPage() {
  const [chartType, setChartType] = useState<"bar" | "line" | "pie">("bar");
  const [threshold, setThreshold] = useState<number>(0);
  const [year, setYear] = useState<2024 | 2023 | 2022>(2024);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-4 items-center">
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <div className="flex gap-2">
            <button onClick={() => setYear(2024)} className={`px-3 py-1 rounded ${year === 2024 ? "bg-indigo-600 text-white" : "bg-white"}`}>2024</button>
            <button onClick={() => setYear(2023)} className={`px-3 py-1 rounded ${year === 2023 ? "bg-indigo-600 text-white" : "bg-white"}`}>2023</button>
            <button onClick={() => setYear(2022)} className={`px-3 py-1 rounded ${year === 2022 ? "bg-indigo-600 text-white" : "bg-white"}`}>2022</button>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <FilterInput threshold={threshold} onThresholdChange={setThreshold} />
          <ChartSwitcher type={chartType} onChange={setChartType} />
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <SalesChart data={monthlySales} chartType={chartType} year={year} threshold={threshold} />
      </div>
    </section>
  );
}
