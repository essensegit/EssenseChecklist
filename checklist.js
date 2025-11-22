import { useState } from "react";

// Checklist items
const items = [
  "Have I identified the trend? (Are the two recent internal structures still holding?)",
  "Have I identified the swing to focus on?",
  "Have I identified what part of the swing price is already?",
  "Is there a sweep of a previous low/high?",
  "After the sweep, has price broken structure (BOS)?",
  "Have I identified the discount zone between the Sweep and BOS?",
  "Have I marked the order block (my entry zone)?",
  "Have I validated my sweep and liquidity (multiple candles forming them)?",
  "Have I validated that on a higher timeframe price is in the premium zone (for sell), or discount zone (for buys)?",
  "Have I confirmed who's in charge between buyers and sellers using footprint chart?"
];

import { Progress } from "@/components/ui/progress";

export default function TradingChecklist() {
  const [checked, setChecked] = useState(Array(items.length).fill(false));

  const toggleCheck = (index) => {
    const updated = [...checked];
    updated[index] = !updated[index];
    setChecked(updated);
  };

  const resetAll = () => setChecked(Array(items.length).fill(false));

  const completed = checked.filter(Boolean).length;
  const progress = (completed / items.length) * 100;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
      <div className="bg-white shadow-xl rounded-2xl p-6 max-w-xl w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">Trading Strategy Checklist</h1>
        <div className="mb-4">
            <Progress value={progress} className="h-3 rounded-xl" />
            <p className="text-center text-sm mt-1">{completed} / {items.length} completed</p>
          </div>
        <ul className="space-y-4">
          {items.map((text, index) => (
            <li key={index} className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={checked[index]}
                onChange={() => toggleCheck(index)}
                className="mt-1 w-5 h-5 rounded-xl border-gray-400"
              />
              <span className="text-gray-800">{text}</span>
            </li>
          ))}
        </ul>
        <button
          onClick={resetAll}
          className="mt-6 w-full bg-gray-900 text-white py-2 rounded-xl shadow hover:bg-gray-700"
        >
          Reset Checklist
        </button>
      </div>
    </div>
  );
}