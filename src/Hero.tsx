import { Hospital } from "lucide-react";

export function Hero() {
  return (
    <div className="mb-8 flex items-center gap-5">
      <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700">
        <Hospital size={38} strokeWidth={1.6} aria-hidden="true" />
      </div>
      <div>
        <h1 className="text-4xl font-bold tracking-tight">
          Book a doctor in a few clicks
        </h1>
        <p className="text-lg text-slate-600">
          Search by name or specialty, then pick a free time.
        </p>
      </div>
    </div>
  );
}
