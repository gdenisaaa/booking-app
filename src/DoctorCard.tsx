import type { Doctor } from "./types";
import { getFreeSlots } from "./api";
import {
  Apple,
  Baby,
  Ear,
  Heart,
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
  isFavorite,
  onToggleFav,
}: {
  doctor: Doctor;
  isSelected: boolean;
  onSelect: () => void;
  isFavorite: boolean;
  onToggleFav: () => void;
}) {
  const Icon = specialtyIcons[doctor.specialties[0]] ?? Stethoscope;
  const nextSlot = getFreeSlots(doctor.id)[0];
  const freeCount = getFreeSlots(doctor.id).length;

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
        <p className="mt-1 text-sm font-semibold text-teal-800">
          {nextSlot
            ? `Next free: ${nextSlot.startTime.slice(0, 10)} · ${nextSlot.startTime.slice(11, 16)}`
            : "No free times"}
        </p>
        {freeCount > 0 && (
          <p className="text-sm text-slate-600">
            {freeCount} free {freeCount === 1 ? "time" : "times"}
          </p>
        )}
      </div>
      <button
        type="button"
        aria-label={`Favourite ${doctor.name}`}
        aria-pressed={isFavorite}
        className="ml-auto flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center self-start rounded-full text-teal-700 hover:bg-teal-100"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFav();
        }}
      >
        <Heart
          size={22}
          fill={isFavorite ? "currentColor" : "none"}
          aria-hidden="true"
        />
      </button>
    </li>
  );
}
