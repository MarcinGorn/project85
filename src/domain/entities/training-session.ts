export type TrainingSessionType =
  | "run"
  | "judo"
  | "strength"
  | "mobility"
  | "bike"
  | "recovery"
  | "rest";

export type TrainingSession = {
  id: string;
  date: string;
  type: TrainingSessionType;
  title: string;
  plannedDurationMinutes?: number;
};
