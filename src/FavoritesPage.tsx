import { Link } from "react-router";
import type { Doctor } from "./types";

export function FavoritesPage({
  doctors,
  onRemove,
}: {
  doctors: Doctor[];
  onRemove: (id: number) => void;
}) {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Favourites</h1>
      {doctors.length === 0 ? (
        <div>
          <p className="text-slate-600">
            Start your favourites list: click the heart on a doctor you like.
          </p>
          <Link
            to="/doctors"
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-teal-700 px-5 font-semibold text-white"
          >
            Find a doctor
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {doctors.map((doctor) => (
            <li
              key={doctor.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <p className="text-lg font-semibold">{doctor.name}</p>
              <p className="text-slate-600">{doctor.specialties.join(", ")}</p>
              <button
                type="button"
                onClick={() => onRemove(doctor.id)}
                className="mt-3 min-h-11 cursor-pointer rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700"
              >
                Remove from favourites
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
