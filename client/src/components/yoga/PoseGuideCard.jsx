import React, { useState } from "react";
import LotusProgress from "../components/progress/LotusProgress";

export default function ProgressPage() {
  // Placeholder streak value for now — replace this with real data
  // once session tracking is wired up (see note below)
  const [streakDays] = useState(7);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <h1 className="text-2xl font-semibold mb-2">Your Practice</h1>
      <p className="text-sm text-gray-500 mb-6">
        Every session helps this lotus grow
      </p>

      <LotusProgress streakDays={streakDays} />

      <p className="text-sm text-gray-400 mt-4 text-center max-w-xs">
        Come back tomorrow to keep your practice going.
      </p>
    </div>
  );
}