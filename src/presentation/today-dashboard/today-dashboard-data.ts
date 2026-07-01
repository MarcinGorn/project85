export type WorkoutMetric = {
  label: string;
  value: string;
};

export type Habit = {
  id: string;
  label: string;
  done: boolean;
};

export type StreakDay = {
  id: string;
  label: string;
  completed: boolean;
  intensity: "rest" | "light" | "solid" | "strong";
};

export const todayDashboardData = {
  greeting: {
    name: "Marcin",
    dateLabel: "Wednesday, July 1",
    readiness: 82,
    message: "A steady day. Keep the work crisp and leave something in the tank."
  },
  workout: {
    title: "Zone 2 Run",
    subtitle: "Easy aerobic base",
    duration: "32 min",
    status: "Ready",
    focus: "Run relaxed, nasal breathing if possible, finish fresh.",
    metrics: [
      { label: "Effort", value: "RPE 4" },
      { label: "Target HR", value: "128-142" },
      { label: "Finish", value: "Mobility 6m" }
    ] satisfies WorkoutMetric[]
  },
  eveningActivity: {
    title: "Evening Mobility",
    time: "20:30",
    duration: "12 min",
    label: "Recovery",
    description: "Hips, ankles, thoracic rotation, and a quiet downshift before sleep."
  },
  habits: [
    { id: "protein", label: "Protein", done: true },
    { id: "steps", label: "8k steps", done: true },
    { id: "water", label: "Water", done: false },
    { id: "sleep", label: "Sleep prep", done: false }
  ] satisfies Habit[],
  weightGoal: {
    currentKg: 95,
    targetKg: 85,
    startKg: 98,
    trendLabel: "-3.0 kg from start"
  },
  weeklyProgress: [
    { id: "mon", label: "M", completed: true, intensity: "strong" },
    { id: "tue", label: "T", completed: true, intensity: "solid" },
    { id: "wed", label: "W", completed: true, intensity: "light" },
    { id: "thu", label: "T", completed: false, intensity: "rest" },
    { id: "fri", label: "F", completed: false, intensity: "rest" },
    { id: "sat", label: "S", completed: false, intensity: "rest" },
    { id: "sun", label: "S", completed: false, intensity: "rest" }
  ] satisfies StreakDay[],
  motivation: {
    quote: "Stack the boring wins. Athletic is built in quiet repetitions.",
    detail: "Today's goal is not a heroic session. It is another clean vote for the person you are becoming."
  }
};
