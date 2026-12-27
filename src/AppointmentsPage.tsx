import type { AppointmentDetails } from "./types";

export function AppointmentsPage({
  appointments,
}: {
  appointments: AppointmentDetails[];
}) {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">
        My appointments
      </h1>
      {appointments.length === 0 ? (
        <p className="text-slate-600">You have no appointments yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {appointments.map((appointment) => (
            <li
              key={appointment.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <p className="text-lg font-semibold">{appointment.doctorName}</p>
              <p className="text-slate-600">
                {appointment.startTime.slice(8, 10)}.
                {appointment.startTime.slice(5, 7)} at{" "}
                {appointment.startTime.slice(11, 16)} ·{" "}
                {appointment.patientName}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
