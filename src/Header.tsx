import { Plus } from "lucide-react";
import type { Page } from "./types";

export function Header({
  page,
  onNavigate,
}: {
  page: Page;
  onNavigate: (page: Page) => void;
}) {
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
          <button
            onClick={() => onNavigate("about")}
            className={`inline-flex min-h-11 cursor-pointer items-center ${
              page === "about"
                ? "font-semibold text-slate-900"
                : "font-medium text-slate-600"
            }`}
          >
            About
          </button>
          <button
            onClick={() => onNavigate("find")}
            className={`inline-flex min-h-11 cursor-pointer items-center ${
              page === "find"
                ? "font-semibold text-slate-900"
                : "font-medium text-slate-600"
            }`}
          >
            Find a doctor
          </button>
          <button
            onClick={() => onNavigate("appointments")}
            className={`inline-flex min-h-11 cursor-pointer items-center ${
              page === "appointments"
                ? "font-semibold text-slate-900"
                : "font-medium text-slate-600"
            }`}
          >
            My appointments
          </button>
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
