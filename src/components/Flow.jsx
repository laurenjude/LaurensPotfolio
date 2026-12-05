/* A small workflow diagram: steps as nodes joined by a line. */
export default function Flow({ steps, label }) {
  return (
    <ol className="flow" aria-label={label}>
      {steps.map((s, i) => (
        <li key={s} className="flow-step" style={{ "--i": i }}>
          <span className="flow-dot" aria-hidden="true" />
          <span className="flow-label">{s}</span>
        </li>
      ))}
    </ol>
  );
}
