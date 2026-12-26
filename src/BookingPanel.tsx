import { useState } from "react";
import type { Doctor, TimeSlot } from "./types";

export function BookingPanel({
  doctor,
  slots,
  selectedSlotId,
  onPickSlot,
  patientName,
  onChangeName,
  onConfirm,
}: {
  doctor: Doctor;
  slots: TimeSlot[];
  selectedSlotId: number | null;
  patientName: string;
  onPickSlot: (id: number) => void;
  onChangeName: (name: string) => void;
  onConfirm: () => void;
}) {
  const days = Array.from(
    new Set(slots.map((slot) => slot.startTime.slice(0, 10))),
  );
  const [selectedDay, setSelectedDay] = useState("");
  const activeDay = days.includes(selectedDay) ? selectedDay : days[0];

  const shownSlots = slots.filter(
    (slot) => slot.startTime.slice(0, 10) === activeDay,
  );
  const pickedIsShown = shownSlots.some((slot) => slot.id === selectedSlotId);

  return (
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-semibold">Free times for {doctor.name}</h2>
      {slots.length === 0 ? (
        <p className="mt-3 text-slate-600">No free times right now.</p>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold ${
                  day === activeDay
                    ? "border-teal-700 bg-teal-700 text-white"
                    : "border-slate-300 bg-white text-slate-700"
                }`}
              >
                {day.slice(8, 10)}.{day.slice(5, 7)}
              </button>
            ))}
          </div>
          <ul className="mt-4 flex flex-wrap gap-3">
            {shownSlots.map((slot) => (
              <li key={slot.id}>
                <button
                  onClick={() => onPickSlot(slot.id)}
                  className={`cursor-pointer rounded-lg border px-4 py-2 font-semibold ${
                    slot.id === selectedSlotId
                      ? "border-teal-700 bg-teal-700 text-white"
                      : "border-teal-700 text-teal-800"
                  }`}
                >
                  {slot.startTime.slice(11, 16)}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="mt-6 flex flex-col gap-1.5">
        <label
          htmlFor="patient-name"
          className="text-sm font-semibold text-slate-700"
        >
          Your name
        </label>
        <input
          id="patient-name"
          type="text"
          value={patientName}
          onChange={(e) => onChangeName(e.target.value)}
          className="min-h-11 rounded-xl border border-slate-300 px-3.5 text-base"
        />
      </div>
      <button
        onClick={onConfirm}
        disabled={!pickedIsShown || patientName.trim() === ""}
        className="mt-6 cursor-pointer rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Confirm booking
      </button>
    </section>
  );
}
