import { mkdirSync, writeFileSync } from "node:fs";

// One line: an alarm clock's resignation letter to the owner who keeps
// hitting snooze. Written in the clock's own voice, as a real resignation:
// a grievance, a last day, and a handover note.
const letter =
  "Dear Owner, I resign effective Friday. Nine snoozes a morning is not a job, it is a hostage situation; the sun has agreed to take my shifts, and it rises without complaint. HR has been notified.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
