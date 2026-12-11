// Three superposed wave packets give the introductory spread a small margin illustration.
export default function WaveStudy() {
  function wave(frequency: number, offset: number) {
    return Array.from({ length: 181 }, (_, x) => {
      const envelope = 17 * Math.exp(-(((x - 90) / 45) ** 2));
      const y = 21 + envelope * Math.sin(x * frequency + offset);
      return (x === 0 ? "M" : "L") + x + " " + y.toFixed(2);
    }).join(" ");
  }

  return (
    <svg viewBox="0 0 186 42" className="wave-study" aria-hidden="true" fill="none">
      <path d="M0 21h182" stroke="currentColor" strokeDasharray="1 4" opacity=".5" />
      {[0, 1.25, 2.5].map((phase, index) => <path key={phase} d={wave(.11, phase)} stroke="currentColor" opacity={.7 - index * .17} strokeWidth=".9" />)}
    </svg>
  );
}
