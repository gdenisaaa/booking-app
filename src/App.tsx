import { DoctorCard } from "./DoctorCard";
import { getDoctors } from "./api";
import { useState } from "react";
import { Header } from "./Header";
import { Hero } from "./Hero";

function App() {
  const doctors = getDoctors();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Hero />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              isSelected={doctor.id === selectedId}
              onSelect={() => setSelectedId(doctor.id)}
            />
          ))}
        </ul>
      </main>
    </div>
  );
}

export default App;
