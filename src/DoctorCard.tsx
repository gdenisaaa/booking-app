import type { Doctor } from "./types";

export function DoctorCard({
  doctor,
  isSelected,
  onSelect,
}: {
  doctor: Doctor;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <li onClick={onSelect}>
      {doctor.name} {doctor.specialties.join(", ")} {isSelected && "✓"}
    </li>
  );
}
