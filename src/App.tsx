import { DoctorCard } from "./DoctorCard";
import { getDoctors } from "./api";
import { useState } from "react";

function App() {
  const doctors = getDoctors();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  return (
    <ul>
      {doctors.map((doctor) => (
        <DoctorCard
          key={doctor.id}
          doctor={doctor}
          isSelected={doctor.id === selectedId}
          onSelect={() => setSelectedId(doctor.id)}
        />
      ))}
    </ul>
  );
}

export default App;
