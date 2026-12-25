export function SpecialtyChips({
  options,
  selected,
  onSelect,
}: {
  options: string[];
  selected: string;
  onSelect: (specialty: string) => void;
}) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${
            option === selected
              ? "border-teal-700 bg-teal-700 text-white"
              : "border-slate-300 bg-white text-slate-700"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
