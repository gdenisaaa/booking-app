import type { Doctor, TimeSlot } from "./types";

export function BookingPanel({
  doctor,
  slots,
  selectedSlotId,
  onPickSlot,
}: {
  doctor: Doctor;
  slots: TimeSlot[];
  selectedSlotId: number | null;
  onPickSlot: (id: number) => void;
}) {
  return (
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-semibold">Free times for {doctor.name}</h2>
      {slots.length === 0 ? (
        <p className="mt-3 text-slate-600">No free times right now.</p>
      ) : (
        <ul className="mt-4 flex flex-wrap gap-3">
          {slots.map((slot) => (
            <li key={slot.id}>
              <button
                onClick={() => onPickSlot(slot.id)}
                className={`rounded-lg border px-4 py-2 font-semibold cursor-pointer ${
                  slot.id === selectedSlotId
                    ? "border-teal-700 bg-teal-700 text-white"
                    : "border-teal-700 text-teal-800"
                }`}
              >
                {slot.startTime.slice(0, 10)} · {slot.startTime.slice(11, 16)}
              </button>
            </li>
          ))}
        </ul>
      )}
      <button
        disabled={selectedSlotId === null}
        className="mt-6 rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white disabled:bg-slate-300 cursor-pointer"
      >
        Confirm booking
      </button>
    </section>
  );
}
