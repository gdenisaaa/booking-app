import { Plus } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-6 py-3">
        <span className="inline-flex items-center gap-2.5 text-xl font-bold text-teal-700">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white">
            <Plus size={18} strokeWidth={2.8} aria-hidden="true" />
          </span>
          Doctors Nearby
        </span>
        <nav className="flex grow gap-6">
          <a
            href="#"
            className="inline-flex min-h-11 items-center font-semibold text-slate-900"
          >
            Find a doctor
          </a>
          <a
            href="#"
            className="inline-flex min-h-11 items-center font-medium text-slate-600"
          >
            My appointments
          </a>
        </nav>
        <a
          href="#"
          className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-5 font-semibold text-slate-900"
        >
          Sign in
        </a>
      </div>
    </header>
  );
}
