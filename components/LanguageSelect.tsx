"use client";

type Option = { value: string; label: string };

type LanguageSelectProps = {
  id: string;
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
};

export function LanguageSelect({
  id,
  label,
  value,
  options,
  onChange,
}: LanguageSelectProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-sm font-medium tracking-tight text-zinc-600"
      >
        {label}
      </label>
      <div className="group relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full cursor-pointer appearance-none rounded-2xl border border-zinc-200/90 bg-white px-4 py-3.5 pr-11 text-[15px] font-medium text-zinc-900 shadow-sm outline-none transition-all duration-200 hover:border-zinc-300 hover:shadow-md focus:border-zinc-400 focus:ring-2 focus:ring-zinc-900/5"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors duration-200 group-hover:text-zinc-500"
          aria-hidden
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </div>
    </div>
  );
}
