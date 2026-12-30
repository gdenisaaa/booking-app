import type {
  Doctor,
  TimeSlot,
  Appointment,
  AppointmentDetails,
} from "./types";

const doctors: Doctor[] = [
  { name: "Oana", id: 1, isAccepting: true, specialties: ["Cardiology"] },
  { name: "Marius", id: 2, isAccepting: true, specialties: ["ORL"] },
  { name: "Andrei", id: 3, isAccepting: true, specialties: ["Pediatrics"] },
  { name: "Bogdan", id: 4, isAccepting: true, specialties: ["Gynecology"] },
  { name: "Mara", id: 5, isAccepting: true, specialties: ["Gastroenterology"] },
];

const slots: TimeSlot[] = [
  { id: 1, doctorId: 1, startTime: "2027-02-01T10:30", state: "free" },
  { id: 2, doctorId: 1, startTime: "2027-02-01T14:30", state: "taken" },
  { id: 3, doctorId: 1, startTime: "2027-02-02T09:00", state: "free" },
  { id: 4, doctorId: 1, startTime: "2027-02-02T11:30", state: "free" },
  { id: 5, doctorId: 2, startTime: "2027-02-01T16:30", state: "free" },
  { id: 6, doctorId: 2, startTime: "2027-02-02T10:00", state: "free" },
  { id: 7, doctorId: 2, startTime: "2027-02-03T15:00", state: "taken" },
  { id: 8, doctorId: 3, startTime: "2027-02-01T09:30", state: "free" },
  { id: 9, doctorId: 3, startTime: "2027-02-02T13:00", state: "free" },
  { id: 10, doctorId: 3, startTime: "2027-02-03T09:30", state: "free" },
  { id: 11, doctorId: 4, startTime: "2027-02-01T12:00", state: "free" },
  { id: 12, doctorId: 4, startTime: "2027-02-03T16:00", state: "free" },
  { id: 13, doctorId: 5, startTime: "2027-02-02T08:30", state: "free" },
  { id: 14, doctorId: 5, startTime: "2027-02-02T09:30", state: "taken" },
  { id: 15, doctorId: 5, startTime: "2027-02-04T10:30", state: "free" },
];

export function getDoctors(): Doctor[] {
  return doctors;
}

export function getFreeSlots(doctorId: number): TimeSlot[] {
  return slots.filter(
    (slot) => slot.doctorId === doctorId && slot.state === "free",
  );
}

const appointments: Appointment[] = [];
let nextAppointmentId = 1;

export function bookSlot(
  slotId: number,
  patientName: string,
): Appointment | null {
  const slot = slots.find((s) => s.id === slotId);
  if (slot === undefined || slot.state === "taken") {
    return null;
  }
  slot.state = "taken";
  const appointment: Appointment = {
    id: nextAppointmentId,
    slotId: slotId,
    patientName: patientName,
    status: "confirmed",
  };
  nextAppointmentId = nextAppointmentId + 1;
  appointments.push(appointment);
  return appointment;
}

export function cancelAppointment(appointmentId: number): Appointment | null {
  const appointment = appointments.find((a) => a.id === appointmentId);
  if (appointment === undefined || appointment.status === "cancelled") {
    return null;
  }
  appointment.status = "cancelled";
  const slot = slots.find((s) => s.id === appointment.slotId);
  if (slot !== undefined) {
    slot.state = "free";
  }
  return appointment;
}

export function getAppointmentDetails(): AppointmentDetails[] {
  return appointments
    .filter((a) => a.status === "confirmed")
    .map((appointment) => {
      const slot = slots.find((s) => s.id === appointment.slotId);
      const doctor = doctors.find((d) => d.id === slot?.doctorId);
      return {
        id: appointment.id,
        patientName: appointment.patientName,
        doctorName: doctor?.name ?? "Unknown doctor",
        startTime: slot?.startTime ?? "",
      };
    });
}
