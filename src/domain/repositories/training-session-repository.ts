import type { TrainingSession } from "@/domain/entities/training-session";

export interface TrainingSessionRepository {
  list(): Promise<TrainingSession[]>;
  save(session: TrainingSession): Promise<void>;
}
