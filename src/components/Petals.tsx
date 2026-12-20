// Decorative falling sakura petals. Hidden automatically for people who prefer reduced motion.
const PETALS = Array.from({ length: 9 }, (_, i) => ({
  left: `${(i * 11 + 5) % 100}%`,
  delay: `${(i * 1.7) % 9}s`,
  duration: `${11 + (i % 5) * 2}s`,
  scale: 0.7 + (i % 4) * 0.2,
}));

export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span key={i} style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration, transform: `scale(${p.scale})` }} />
      ))}
    </div>
  );
}
