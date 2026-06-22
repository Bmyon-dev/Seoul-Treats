const LABELS = {
  0: "Not spicy",
  1: "Mild",
  2: "Medium",
  3: "Hot",
  4: "Very hot",
  5: "Extreme",
};

export default function SpiceMeter({ level, size = "md" }) {
  if (level === undefined || level === null) return null;

  return (
    <div className={`spice-meter spice-meter--${size}`}>
      <div className="spice-meter__dots" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`spice-meter__dot ${n <= level ? "is-filled" : ""}`}
          />
        ))}
      </div>
      <span className="spice-meter__label">{LABELS[level]}</span>
    </div>
  );
}
