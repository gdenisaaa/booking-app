import type { Doctor } from "./types";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <li>
      {doctor.name} {doctor.specialties.join(", ")}
    </li>
  );
}
