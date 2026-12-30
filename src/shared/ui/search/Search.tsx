import { Search as SearchIcon } from "lucide-react";

interface Props {
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
}
export default function Search({ value, onChange, placeholder }: Props) {
  return (
    <label className="flex w-full items-center gap-3 rounded-xl bg-soft px-4 py-3 text-muted focus-within:ring-2 focus-within:ring-brand">
      <SearchIcon size={18} />
      <input
        aria-label={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
        placeholder={placeholder}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
