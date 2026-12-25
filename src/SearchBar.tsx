import { Search } from "lucide-react";

export function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (text: string) => void;
}) {
  return (
    <div className="mb-6 flex flex-col gap-1.5">
      <label htmlFor="q" className="text-sm font-semibold text-slate-700">
        Doctor or specialty
      </label>
      <div className="flex min-h-12 items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-3.5">
        <Search size={18} className="text-slate-600" aria-hidden="true" />
        <input
          id="q"
          type="text"
          placeholder="Try Cardiology or Oana"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-11 min-w-0 grow bg-transparent text-base outline-none"
        />
      </div>
    </div>
  );
}
