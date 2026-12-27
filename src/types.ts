export interface Doctor {
  name: string;
  id: number;
  isAccepting: boolean;
  specialties: string[];
}

export interface TimeSlot {
  id: number;
  doctorId: number;
  startTime: string;
  state: "free" | "taken";
}

export interface Appointment {
  id: number;
  slotId: number;
  patientName: string;
  status: "confirmed" | "cancelled";
}

export interface AppointmentDetails {
  id: number;
  patientName: string;
  doctorName: string;
  startTime: string;
}

export type Page = "find" | "appointments" | "about";
