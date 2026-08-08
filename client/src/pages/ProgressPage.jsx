import React, { useState } from "react";
import LotusProgress from "../components/progress/LotusProgress";

const STAGES = ["Seed", "Bud", "Opening", "Blooming", "Radiant"];
const STAGE_THRESHOLDS = [0, 3, 7, 14, 30];

const QUOTES = {
  Seed: "Every journey begins with a single seed of intention.",
  Bud: "Small steps, quietly taken, are still steps forward.",
  Opening: "The mind, like the lotus, opens gradually toward the light.",
  Blooming: "What was once buried in mud now rises in full bloom.",
  Radiant: "Peace comes not from arrival, but from steady practice.",
};

function currentStageIndex(days) {
  let idx = 0;
  STAGE_THRESHOLDS.forEach((t, i) => {
    if (days >= t) idx = i;
  });
  return idx;
}

export default function ProgressPage() {
  const [streakDays, setStreakDays] = useState(0);
  const stageIdx = currentStageIndex(streakDays);
  const stageName = STAGES[stageIdx];

  return (
    <div className="min-h-screen bg-[#0D1B2A] text-white flex flex-col items-center px-4 pt-32 pb-12">
      <h1 className="text-3xl font-semibold mb-1">Your Practice Journey</h1>
      <p className="text-sm text-gray-400 mb-10">
        Every session helps this lotus grow
      </p>

      <LotusProgress streakDays={streakDays} />

      <div className="flex items-center gap-2 mt-8">
        {STAGES.map((s, i) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-3 h-3 rounded-full transition-colors duration-500 ${
                i <= stageIdx ? "bg-amber-400" : "bg-white/15"
              }`}
            />
            {i < STAGES.length - 1 && (
              <div
                className={`w-8 h-0.5 transition-colors duration-500 ${
                  i < stageIdx ? "bg-amber-400" : "bg-white/15"
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-2 text-[11px] text-gray-500">
        {STAGES.map((s) => (
          <span key={s} className="w-10 text-center">{s}</span>
        ))}
      </div>

      <p className="text-center text-gray-300 italic max-w-sm mt-10 text-sm leading-relaxed">
        "{QUOTES[stageName]}"
      </p>

      <div className="flex flex-wrap justify-center gap-1.5 max-w-md mt-10">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              i < streakDays ? "bg-pink-400" : "bg-white/10"
            }`}
          />
        ))}
      </div>

      <div className="flex items-center gap-4 mt-10 text-sm">
        <button
          onClick={() => setStreakDays((d) => Math.max(0, d - 1))}
          className="px-3 py-1 rounded bg-white/10 hover:bg-white/20"
        >
          − Day
        </button>
        <span className="text-gray-400">Day {streakDays}</span>
        <button
          onClick={() => setStreakDays((d) => Math.min(30, d + 1))}
          className="px-3 py-1 rounded bg-white/10 hover:bg-white/20"
        >
          + Day
        </button>
      </div>
    </div>
  );
}