import { DoctorCard } from "./DoctorCard";
import { getDoctors } from "./api";

function App() {
  const doctors = getDoctors();
  return (
    <ul>
      {doctors.map((doctor) => (
        <DoctorCard key={doctor.id} doctor={doctor} />
      ))}
    </ul>
  );
}

export default App;
