import { useState } from "react";

interface Props {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete?: string;
  children?: React.ReactNode;
}

export default function PasswordField({ id, label, value, onChange, error, autoComplete, children }: Props) {
  const [show, setShow] = useState(false);
  return (
    <div className={`field${error ? " has-error" : ""}`}>
      <label htmlFor={id}>{label} <span className="req" aria-hidden="true">*</span></label>
      <div className="input-with-btn">
        <input
          id={id} name={id} type={show ? "text" : "password"} value={value} autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined}
        />
        <button type="button" onClick={() => setShow((s) => !s)} aria-pressed={show} aria-label={show ? "Hide password" : "Show password"}>
          {show ? "Hide" : "Show"}
        </button>
      </div>
      {error && <p className="error" id={`${id}-err`}>{error}</p>}
      {children}
    </div>
  );
}
