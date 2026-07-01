import type { Measurement } from "@/domain/entities/measurement";

export interface MeasurementRepository {
  list(): Promise<Measurement[]>;
  save(measurement: Measurement): Promise<void>;
}
