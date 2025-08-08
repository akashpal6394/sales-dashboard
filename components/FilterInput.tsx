import React from "react";

type Props = {
  threshold: number;
  onThresholdChange: (n: number) => void;
};

export default function FilterInput({ threshold, onThresholdChange }: Props) {
  return (
    <div className="flex gap-2 items-center">
      <label className="text-sm">Sales threshold:</label>
      <input
        type="number"
        value={threshold}
        onChange={(e) => onThresholdChange(Number(e.target.value))}
        className="px-2 py-1 border rounded w-32"
        placeholder="Enter value"
      />
      <button
        onClick={() => onThresholdChange(0)}
        className="px-3 py-1 bg-gray-200 rounded"
      >
        Reset
      </button>
    </div>
  );
}
