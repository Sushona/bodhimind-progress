const STORAGE_KEY = "bodhimind_progress";

function todayString() {
  return new Date().toISOString().split("T")[0]; // e.g. "2026-08-08"
}

export function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { totalDays: 0, lastSessionDate: null };
    return JSON.parse(raw);
  } catch {
    return { totalDays: 0, lastSessionDate: null };
  }
}

// Call this once, right when a session (meditation/yoga) is marked complete.
// Multiple sessions on the same calendar day only count as 1 day.
export function recordSessionComplete() {
  const data = getProgress();
  const today = todayString();

  if (data.lastSessionDate === today) {
    // already counted today, no change
    return data.totalDays;
  }

  const updated = {
    totalDays: data.totalDays + 1,
    lastSessionDate: today,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated.totalDays;
}