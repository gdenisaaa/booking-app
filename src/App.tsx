import { DoctorCard } from "./DoctorCard";
import { getDoctors } from "./api";
import { useState } from "react";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { SearchBar } from "./SearchBar";
SearchBar;

function App() {
  const doctors = getDoctors();

  const [query, setQuery] = useState("");
  const q = query.toLowerCase();
  const visibleDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(q) ||
      doctor.specialties.join(" ").toLowerCase().includes(q),
  );

  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Hero />
        <SearchBar value={query} onChange={setQuery} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDoctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              isSelected={doctor.id === selectedId}
              onSelect={() => setSelectedId(doctor.id)}
            />
          ))}
        </ul>
        {visibleDoctors.length === 0 && (
          <p className="text-slate-600">
            No doctors found. Try another name or specialty.
          </p>
        )}
      </main>
    </div>
  );
}

export default App;
