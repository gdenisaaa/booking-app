import { DoctorCard } from "./DoctorCard";
import {
  getDoctors,
  getFreeSlots,
  bookSlot,
  cancelAppointment,
  getAppointmentDetails,
} from "./api";
import { Fragment, useState } from "react";
import { Route, Routes } from "react-router";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { SearchBar } from "./SearchBar";
import { SpecialtyChips } from "./SpecialtyChips";
import { BookingPanel } from "./BookingPanel";
import { AppointmentsPage } from "./AppointmentsPage";
import { AboutPage } from "./AboutPage";
import type { Appointment } from "./types";

function App() {
  const doctors = getDoctors();

  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<number | null>(null);
  const [patientName, setPatientName] = useState("");
  const [confirmed, setConfirmed] = useState<Appointment | null>(null);
  const [bookingFailed, setBookingFailed] = useState(false);
  const [appointments, setAppointments] = useState(getAppointmentDetails());

  function clearSelection() {
    setSelectedId(null);
    setSelectedSlotId(null);
    setConfirmed(null);
    setBookingFailed(false);
  }

  function handleConfirm() {
    if (selectedSlotId === null) return;
    const appointment = bookSlot(selectedSlotId, patientName);
    if (appointment === null) {
      setBookingFailed(true);
      setConfirmed(null);
    } else {
      setConfirmed(appointment);
      setBookingFailed(false);
      setSelectedSlotId(null);
      setPatientName("");
      setAppointments(getAppointmentDetails());
    }
  }

  function handleCancel(id: number) {
    cancelAppointment(id);
    setAppointments(getAppointmentDetails());
  }

  const specialties = [
    "All",
    "Cardiology",
    "ORL",
    "Pediatrics",
    "Gynecology",
    "Gastroenterology",
  ];

  const freeSlots = selectedId === null ? [] : getFreeSlots(selectedId);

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
        <Routes>
          <Route path="/" element={<AboutPage />} />
          <Route
            path="/doctors"
            element={
              <>
                <Hero />
                <SearchBar
                  value={query}
                  onChange={(text) => {
                    setQuery(text);
                    clearSelection();
                  }}
                />
                <SpecialtyChips
                  options={specialties}
                  selected={specialty}
                  onSelect={(chosen) => {
                    setSpecialty(chosen);
                    clearSelection();
                  }}
                />
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleDoctors.map((doctor) => (
                    <Fragment key={doctor.id}>
                      <DoctorCard
                        doctor={doctor}
                        isSelected={doctor.id === selectedId}
                        onSelect={() => {
                          clearSelection();
                          setSelectedId(doctor.id);
                        }}
                      />
                      {doctor.id === selectedId && (
                        <li className="col-span-full">
                          <BookingPanel
                            doctor={doctor}
                            slots={freeSlots}
                            selectedSlotId={selectedSlotId}
                            onPickSlot={setSelectedSlotId}
                            patientName={patientName}
                            onChangeName={setPatientName}
                            onConfirm={handleConfirm}
                          />
                          {confirmed && (
                            <p className="mt-4 rounded-lg bg-teal-50 p-4 font-semibold text-teal-900">
                              Booked! Thank you, {confirmed.patientName}. Your
                              appointment number is {confirmed.id}.
                            </p>
                          )}
                          {bookingFailed && (
                            <p className="mt-4 rounded-lg bg-red-50 p-4 font-semibold text-red-900">
                              Sorry, this time was just taken. Please pick
                              another one.
                            </p>
                          )}
                        </li>
                      )}
                    </Fragment>
                  ))}
                </ul>
                {visibleDoctors.length === 0 && (
                  <p className="text-slate-600">
                    No doctors found. Try another name or specialty.
                  </p>
                )}
              </>
            }
          />
          <Route
            path="/appointments"
            element={
              <AppointmentsPage
                appointments={appointments}
                onCancel={handleCancel}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
