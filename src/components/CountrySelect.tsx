import { useMemo, useState } from "react";
import { COUNTRIES } from "../data/countries";

interface Props {
  value: string; // country name
  onChange: (countryName: string) => void;
  error?: string;
}

// A searchable dropdown: type to filter, click or press Enter to choose.
export default function CountrySelect({ value, onChange, error }: Props) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNTRIES.filter((c) => !q || c.name.toLowerCase().includes(q) || c.dial.includes(q));
  }, [query]);

  function choose(name: string) {
    onChange(name);
    setQuery(name);
    setOpen(false);
  }

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, matches.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && open && matches[active]) { e.preventDefault(); choose(matches[active].name); }
    else if (e.key === "Escape") setOpen(false);
  }

  return (
    <div className={`field${error ? " has-error" : ""}`}>
      <label htmlFor="country">Country <span className="req" aria-hidden="true">*</span></label>
      <div className="combo">
        <input
          id="country" name="country" type="text" autoComplete="off" placeholder="Start typing, for example Japan"
          role="combobox" aria-expanded={open} aria-controls="country-list" aria-autocomplete="list" aria-invalid={!!error}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); if (value) onChange(""); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => { setOpen(false); }, 120)}
          onKeyDown={onKey}
        />
        {open && (
          <ul id="country-list" role="listbox">
            {matches.length === 0 && <li aria-disabled="true">No country found</li>}
            {matches.map((c, i) => (
              <li key={c.code} role="option" aria-selected={i === active} onMouseDown={(e) => { e.preventDefault(); choose(c.name); }}>
                <span>{c.name}</span><span className="dial">{c.dial}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
