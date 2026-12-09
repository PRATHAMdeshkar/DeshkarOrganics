// One drawing that morphs: petals fold away, the fruit swells and changes colour.
export default function FruitGrowth({ inches, colour, rest }) {
  const flower = !rest && inches === 0;
  const scale = inches / 3.5;
  return (
    <svg className="fruit" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="62" r="50" className="fruit-guide" />
      <g className="fruit-body" style={{ transform: `scale(${scale})` }}>
        <circle cx="60" cy="62" r="50" style={{ fill: colour }} />
        <ellipse cx="43" cy="44" rx="12" ry="8" fill="#fff" opacity=".28" transform="rotate(-35 43 44)" />
        <path d="M60 13c4-10 18-13 28-8-4 11-17 15-28 8z" fill="#2f6b30" />
      </g>
      <g className={`petals ${flower ? "" : "is-gone"}`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="60" cy="36" rx="13" ry="26" fill="#fff" stroke="#d9d4c3" transform={`rotate(${a} 60 62)`} />
        ))}
        <circle cx="60" cy="62" r="11" fill="#f2c230" />
      </g>
      <path className={`sprout ${rest ? "" : "is-gone"}`} d="M60 90V58m0 8C48 66 40 58 40 46c13 0 20 7 20 20zm0-8c0-12 8-20 21-20 0 13-9 20-21 20z" />
    </svg>
  );
}
