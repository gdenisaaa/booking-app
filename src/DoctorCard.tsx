import type { Doctor } from "./types";
import {
  Apple,
  Baby,
  Ear,
  HeartPulse,
  Stethoscope,
  Venus,
  type LucideIcon,
} from "lucide-react";

const specialtyIcons: Record<string, LucideIcon> = {
  Cardiology: HeartPulse,
  ORL: Ear,
  Pediatrics: Baby,
  Gynecology: Venus,
  Gastroenterology: Apple,
};

export function DoctorCard({
  doctor,
  isSelected,
  onSelect,
}: {
  doctor: Doctor;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const Icon = specialtyIcons[doctor.specialties[0]] ?? Stethoscope;

  return (
    <li
      className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 bg-white p-5 ${
        isSelected ? "border-teal-700" : "border-slate-200"
      }`}
      onClick={onSelect}
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
        <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
      </div>
      <div>
        <p className="text-lg font-semibold">
          {doctor.name} {isSelected && "✓"}
        </p>
        <p className="text-sm text-slate-600">
          {doctor.specialties.join(", ")}
        </p>
      </div>
    </li>
  );
}
