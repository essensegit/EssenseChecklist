"use client";
import { useState } from "react";
import { Progress } from "./ui/progress";

const items = [
  "Have I identified the trend? (Are the two recent internal structures still holding?)",
  "Have I identified the swing to focus on?",
  "Have I identified what part of the swing price is already?",
  "Is there a sweep of a previous low/high?",
  "After the sweep, has price broken structure (BOS)?",
  "Have I identified the discount zone between the Sweep and BOS?",
  "Have I marked the order block (my entry zone)?",
  "Have I validated my sweep and liquidity (multiple candles forming them)?",
  "Have I validated higher timeframe premium/discount zones?",
  "Have I confirmed buyer/seller control using footprint chart?"
];

export default function Checklist() {
  const [checked, setChecked] = useState(Array(items.length).fill(false));

  const toggleCheck = (i) => {
    const arr = [...checked];
    arr[i] = !arr[i];
    setChecked(arr);
  };

  const completed = checked.filter(Boolean).length;
  const progress = (completed / items.length) * 100;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl max-w-xl w-full">
      <h1 className="text-2xl font-bold mb-4 text-center">Trading Checklist</h1>

      <Progress value={progress} />
      <p className="text-center text-sm mt-1">{completed} / {items.length} completed</p>

      <ul className="mt-4 space-y-4">
        {items.map((txt, i) => (
          <li key={i} className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={checked[i]}
              onChange={() => toggleCheck(i)}
              className="w-5 h-5 mt-1"
            />
            <span>{txt}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => setChecked(Array(items.length).fill(false))}
        className="mt-6 w-full py-2 bg-black text-white rounded-xl"
      >
        Reset Checklist
      </button>
    </div>
  );
}