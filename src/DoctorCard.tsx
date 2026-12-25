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
    <li
      className={`cursor-pointer rounded-xl border-2 bg-white p-5 ${
        isSelected ? "border-teal-700" : "border-slate-200"
      }`}
      onClick={onSelect}
    >
      <p className="text-lg font-semibold">
        {doctor.name} {isSelected && "✓"}
      </p>
      <p className="text-sm text-slate-600">{doctor.specialties.join(", ")}</p>
    </li>
  );
}
