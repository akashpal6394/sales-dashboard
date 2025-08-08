import React from "react";

type ChartType = "bar" | "line" | "pie";

type Props = {
  type: ChartType;
  onChange: (t: ChartType) => void;
};

export default function ChartSwitcher({ type, onChange }: Props) {
  return (
    <div className="flex gap-2">
      <button
        className={`px-3 py-1 rounded ${type === "bar" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}
        onClick={() => onChange("bar")}
      >
        Bar
      </button>
      <button
        className={`px-3 py-1 rounded ${type === "line" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}
        onClick={() => onChange("line")}
      >
        Line
      </button>
      <button
        className={`px-3 py-1 rounded ${type === "pie" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}
        onClick={() => onChange("pie")}
      >
        Pie
      </button>
    </div>
  );
}
