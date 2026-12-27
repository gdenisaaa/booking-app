import { CalendarCheck, Hospital, Search } from "lucide-react";

export function AboutPage() {
  return (
    <section className="flex min-h-[80vh] max-w-2xl flex-col justify-between">
      <div>
        <div className="mb-6 flex h-18 w-18 items-center justify-center rounded-full bg-teal-100 text-teal-700">
          <Hospital size={38} strokeWidth={1.6} aria-hidden="true" />
        </div>
        <h1 className="mb-3 text-4xl font-bold tracking-tight">
          About Doctors Nearby
        </h1>
        <p className="mb-6 text-lg text-slate-600">
          Doctors Nearby helps you find a doctor and book a free time in a few
          clicks, without phone calls.
        </p>
        <ul className="flex flex-col gap-4">
          <li className="flex items-center gap-3">
            <Search size={22} className="text-teal-700" aria-hidden="true" />
            Search by name or specialty
          </li>
          <li className="flex items-center gap-3">
            <CalendarCheck
              size={22}
              className="text-teal-700"
              aria-hidden="true"
            />
            Pick a day and a free time
          </li>
          <li className="flex items-center gap-3">
            <Hospital size={22} className="text-teal-700" aria-hidden="true" />
            See all your appointments in one place
          </li>
        </ul>
      </div>
      <p className="mt-8 text-sm text-slate-500">
        This is a portfolio project built with React and TypeScript. The doctors
        and times are sample data.
      </p>
    </section>
  );
}
