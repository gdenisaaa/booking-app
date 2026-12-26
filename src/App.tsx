import { DoctorCard } from "./DoctorCard";
import { getDoctors, getFreeSlots } from "./api";
import { useState } from "react";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { SearchBar } from "./SearchBar";
import { SpecialtyChips } from "./SpecialtyChips";
import { BookingPanel } from "./BookingPanel";

function App() {
  const doctors = getDoctors();

  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<number | null>(null);

  const specialties = ["All", "Cardiology", "ORL"];

  const freeSlots = selectedId === null ? [] : getFreeSlots(selectedId);
  const selectedDoctor = doctors.find((doctor) => doctor.id === selectedId);

  const q = query.toLowerCase();
  const visibleDoctors = doctors.filter((doctor) => {
    const matchesText =
      doctor.name.toLowerCase().includes(q) ||
      doctor.specialties.join(" ").toLowerCase().includes(q);
    const matchesSpecialty =
      specialty === "All" || doctor.specialties.includes(specialty);
    return matchesText && matchesSpecialty;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Hero />
        <SearchBar value={query} onChange={setQuery} />
        <SpecialtyChips
          options={specialties}
          selected={specialty}
          onSelect={setSpecialty}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDoctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              isSelected={doctor.id === selectedId}
              onSelect={() => {
                setSelectedId(doctor.id);
                setSelectedSlotId(null);
              }}
            />
          ))}
        </ul>
        {visibleDoctors.length === 0 && (
          <p className="text-slate-600">
            No doctors found. Try another name or specialty.
          </p>
        )}
        {selectedDoctor && (
          <BookingPanel
            doctor={selectedDoctor}
            slots={freeSlots}
            selectedSlotId={selectedSlotId}
            onPickSlot={setSelectedSlotId}
          />
        )}
      </main>
    </div>
  );
}

export default App;
