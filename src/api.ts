import type { Doctor, TimeSlot } from "./types";

const doctors: Doctor[] = [
  { name: "Oana", id: 1234, isAccepting: true, specialties: ["cardiology"] },
  { name: "Marius", id: 12345, isAccepting: true, specialties: ["ORL"] },
];

const slots: TimeSlot[] = [
  { id: 1, doctorId: 1234, startTime: "2026-12-31T10:30", state: "free" },
  { id: 2, doctorId: 1234, startTime: "2026-12-31T14:30", state: "taken" },
  { id: 3, doctorId: 12345, startTime: "2026-12-31T16:30", state: "free" },
];

export function getDoctors(): Doctor[] {
  return doctors;
}

export function getFreeSlots(doctorId: number): TimeSlot[] {
  return slots.filter(
    (slot) => slot.doctorId === doctorId && slot.state === "free",
  );
}
