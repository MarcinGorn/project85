import Dexie, { type Table } from "dexie";

import type { Measurement } from "@/domain/entities/measurement";
import type { TrainingSession } from "@/domain/entities/training-session";

export class Project85Database extends Dexie {
  measurements!: Table<Measurement, string>;
  trainingSessions!: Table<TrainingSession, string>;

  constructor() {
    super("project85");

    this.version(1).stores({
      measurements: "id, recordedAt",
      trainingSessions: "id, date, type"
    });
  }
}

export const db = new Project85Database();
