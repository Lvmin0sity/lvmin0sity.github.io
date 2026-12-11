import "./orbital-study.css";

const centre = { x: 292, y: 207 };
const radius = 86;
const radians = Math.PI / 180;

// Project the visible half of each latitude and meridian onto the page.
function surfaceLine(latitude: number | null, longitude: number | null) {
  const path: string[] = [];
  let drawing = false;
  for (let step = 0; step <= 180; step++) {
    const lat = (latitude ?? step - 90) * radians;
    const lon = (longitude ?? step * 2 - 180) * radians;
    const horizontal = Math.cos(lat) * Math.sin(lon);
    const vertical = Math.sin(lat);
    const depth = Math.cos(lat) * Math.cos(lon);
    const inclination = 20 * radians;
    const tilt = 25 * radians;
    const projectedY = -vertical * Math.cos(inclination) + depth * Math.sin(inclination);
    const isVisible = vertical * Math.sin(inclination) + depth * Math.cos(inclination) > 0;
    if (isVisible) {
      const x = centre.x + radius * (horizontal * Math.cos(tilt) - projectedY * Math.sin(tilt));
      const y = centre.y + radius * (horizontal * Math.sin(tilt) + projectedY * Math.cos(tilt));
      path.push(`${drawing ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    drawing = isVisible;
  }
  return path.join(" ");
}

const parallels = [-65, -40, -15, 10, 35, 60].map((lat) => surfaceLine(lat, null)).join(" ");
const meridians = [-110, -80, -50, -20, 10, 40, 70, 100].map((lon) => surfaceLine(null, lon)).join(" ");

// A fixed seed keeps the field identical between server renders.
function starField() {
  let seed = 1812;
  const sample = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: 107 }, (_, index) => ({
    x: Math.round(22 + sample() * 520),
    y: Math.round(19 + sample() * 388),
    r: index % 13 === 0 ? 1.1 : 0.34 + sample() * 0.42,
    opacity: 0.25 + sample() * 0.44,
  }));
}
const stars = starField();
const registrationMarks = [[108, 84], [457, 301], [343, 39], [118, 335]];
const glints = [[92, 167, 0.86], [395, 70, 0.88], [473, 233, 0.68], [212, 354, 0.53]];

export default function OrbitalStudy() {
  return (
    <svg className="orbital-study" viewBox="0 0 560 430" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="orbital-halo">
          <stop className="orbital-halo-colour" stopOpacity=".54" />
          <stop className="orbital-halo-colour" offset=".61" stopOpacity=".27" />
          <stop className="orbital-halo-colour" offset="1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="orbital-sphere" cx=".32" cy=".25" r=".8">
          <stop className="orbital-pearl" />
          <stop className="orbital-light" offset=".36" />
          <stop className="orbital-wheat" offset=".69" />
          <stop className="orbital-shadow" offset=".91" />
          <stop className="orbital-rim" offset="1" />
        </radialGradient>
        <radialGradient id="orbital-moon" cx=".29" cy=".25" r=".78">
          <stop className="orbital-light" />
          <stop className="orbital-wheat" offset=".48" />
          <stop className="orbital-shadow" offset=".85" />
          <stop className="orbital-rim" offset="1" />
        </radialGradient>
        <filter id="orbital-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" seed="32" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <pattern id="orbital-paper" width="94" height="94" patternUnits="userSpaceOnUse">
          <rect width="94" height="94" filter="url(#orbital-grain)" />
        </pattern>
        <clipPath id="orbital-ball-clip"><circle cx={centre.x} cy={centre.y} r={radius} /></clipPath>
        <path id="orbital-glint" d="M0-7C.6-1.6 1.4-.7 6 0 1.4.6.6 1.6 0 7-.5 1.6-1.4.6-6 0-1.4-.7-.5-1.6 0-7Z" />
      </defs>

      <ellipse cx="290" cy="210" rx="260" ry="194" fill="url(#orbital-halo)" />
      <g className="orbital-stars">
        {stars.map((star, index) => <circle key={index} cx={star.x} cy={star.y} r={star.r} opacity={star.opacity} />)}
      </g>
      <g className="orbital-guides" strokeWidth=".6">
        <path d="M58 301 510 116M203 365 374 59" strokeDasharray="2 5" />
        <circle cx={centre.x} cy={centre.y} r="137" strokeDasharray="1 4" />
        {registrationMarks.map(([x, y]) => (
          <path key={x} d={`M${x - 4} ${y}h8M${x} ${y - 4}v8`} />
        ))}
      </g>

      {/* Back and front halves are drawn separately to give the rings depth. */}
      <g transform="translate(292 207)" className="orbital-lines">
        <g transform="rotate(-19)">
          <path d="M-244 0a244 57 0 0 1 488 0" strokeWidth="1" />
          <path d="M-239 -8c16-34 116-52 231-53" strokeWidth=".52" opacity=".53" />
          <circle cx="161" cy="-42.8" r="2.35" className="orbital-marker" />
        </g>
        <g transform="rotate(-57)">
          <path d="M-174 0a174 62 0 0 1 348 0" strokeWidth=".8" />
          <circle cx="141" cy="-36.3" r="2.2" className="orbital-marker" />
        </g>
        <g transform="rotate(48)">
          <path d="M-153 0a153 75 0 0 1 306 0" strokeWidth=".67" opacity=".84" />
        </g>
      </g>

      <circle cx={centre.x} cy={centre.y} r={radius} fill="url(#orbital-sphere)" />
      <g clipPath="url(#orbital-ball-clip)">
        <circle cx={centre.x} cy={centre.y} r={radius} fill="url(#orbital-paper)" className="orbital-surface" />
        <g className="orbital-grid" strokeWidth=".5">
          <path d={parallels} /><path d={meridians} />
        </g>
      </g>
      <circle cx={centre.x} cy={centre.y} r={radius} className="orbital-limb" strokeWidth=".65" />

      <g className="orbital-lines" transform="translate(292 207)">
        <g transform="rotate(48)">
          <path d="M-153 0a153 75 0 0 0 306 0" strokeWidth=".65" opacity=".82" />
          <circle cx="115" cy="49.5" r="2.3" className="orbital-marker" />
        </g>
        <g transform="rotate(-57)">
          <path d="M-174 0a174 62 0 0 0 348 0" strokeWidth=".82" />
          <circle cx="-118" cy="45.5" r="2.5" className="orbital-marker" />
        </g>
        <g transform="rotate(-19)">
          <path d="M-244 0a244 57 0 0 0 488 0" strokeWidth="1.05" />
          <circle cx="-180" cy="38.5" r="6.2" fill="url(#orbital-moon)" strokeWidth=".45" />
          <circle cx="225" cy="22" r="2.9" className="orbital-marker" />
        </g>
      </g>

      <g className="orbital-glints">
        {glints.map(([x, y, scale], index) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
            <use href="#orbital-glint" className={index % 2 === 0 ? "orbital-twinkle" : "orbital-twinkle orbital-twinkle-late"} />
          </g>
        ))}
      </g>
      <g className="orbital-annotation">
        <path d="m405 228 34 31h25" strokeWidth=".65" />
        <circle cx="405" cy="228" r="1.45" stroke="none" />
        <text x="441" y="275" stroke="none">orbital plane</text>
      </g>
    </svg>
  );
}
