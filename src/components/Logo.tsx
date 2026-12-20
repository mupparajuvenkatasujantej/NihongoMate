import { useState } from "react";
import { Link } from "react-router-dom";

// Uses your own logo file (public/nihongomate-logo.png). If the file is missing, a red 日 seal is shown instead.
export default function Logo() {
  const [broken, setBroken] = useState(false);
  return (
    <Link to="/" className="brand" aria-label="NihongoMate home">
      {broken ? (
        <span className="hanko" aria-hidden="true">日</span>
      ) : (
        <img src="/nihongomate-logo.png" alt="" onError={() => setBroken(true)} />
      )}
      <span>NihongoMate</span>
    </Link>
  );
}
