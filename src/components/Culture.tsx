import {
  type CultureMotif,
  type CultureShowcaseContent,
} from "../content/types";
import "./showcases.css";

function WorldStudy() {
  return (
    <>
      <circle className="study-wash" cx="150" cy="37" r="29" />
      <path className="study-hairline" d="M11 89h201M29 94h155M45 98h95" />
      <path className="study-far" d="m2 86 36-24 9 5 20-17 14 9 21-25 24 28 17-9 37 28 31 6Z" />
      <path className="study-middle" d="m2 86 34-17 17 6 31-21 31 25 21-11 40 18Z" />
      <path className="study-near" d="M2 87q25-6 35-16l12 7 13-3 20 10 20-2 18 4 21-6 19 6 20-17 15 4 13 13Z" />
      <g className="study-hairline">
        <path d="m88 56 13-17 7 15 5 3 4 9m-41-10-8 5-6 8m86-11 9 10 4 1 8 9" />
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={`m${12 + i * 5} ${85 - i * 1.7} 9-3m${134 + i * 4} ${82 + i / 4} 10-3`} />
        ))}
      </g>
      <path className="study-ink" d="m32 63 8-3 6 1m-4-5 5-1 4 1" />
    </>
  );
}

function LyreStudy() {
  return (
    <>
      <circle className="study-wash" cx="112" cy="60" r="40" />
      <g className="study-hairline">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M14 ${42 + i * 6}C63 ${16 + i * 6} 140 ${84 + i * 6} 204 ${44 + i * 6}`} />
        ))}
      </g>
      <g transform="rotate(-8 104 55)">
        <path className="study-middle" d="M71 18c11 1 15 11 12 23-2 9-6 17-5 26 1 20 13 30 27 30s27-12 27-31c0-12-9-24-8-34 0-8 4-12 11-14-3 7-2 14 1 22 10 25 9 42-4 55-7 7-15 10-27 10-20 0-35-14-36-33-1-14 8-28 8-39 0-7-1-11-6-15Z" />
        <path className="study-near" d="M74 31h61v4H74zM81 76q23 9 48-1c-5 14-12 21-24 21-13 0-19-8-24-20Z" />
        {[89, 96, 103, 110, 117, 124].map((x, i) => (
          <path key={x} className="study-ink" d={`M${x} 30l${(105 - x) * 0.45} ${50 + Math.sin(i * 0.6) * 8}`} />
        ))}
        <path className="study-ink" d="m94 86 22-.5" />
      </g>
    </>
  );
}

function MindStudy() {
  return (
    <>
      <circle className="study-wash" cx="110" cy="62" r="38" />
      <g className="study-ink">
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${12 + i * 0.8} ${69 + i * 0.62}C${41 + i * 1.5} ${94 - i * 2.1} ${51 - i * 1.6} ${7 + i * 1.7} ${83 + i * 1.2} ${34 + i * 2.1}S${125 + i * 0.55} ${101 - i * 1.7} ${150 + i * 0.5} ${68 - i * 1.4}S${183 - i * 0.3} ${35 + i * 1.6} ${204 - i * 0.7} ${62 + i * 0.2}`} />
        ))}
      </g>
      <path className="study-hairline" d="m33 28 22-8 13 3m92 64 12 6 24-10" />
      {[[33, 28], [55, 20], [68, 23], [160, 87], [172, 93], [196, 83]].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="1.5" className="study-point" />
      ))}
    </>
  );
}

const motifs = { worlds: WorldStudy, lyre: LyreStudy, mind: MindStudy };

function CultureIllustration({ motif }: { motif: CultureMotif }) {
  const Drawing = motifs[motif];
  return (
    <svg viewBox="0 0 220 118" aria-hidden="true" className={`culture-study study-${motif}`}>
      <Drawing />
    </svg>
  );
}

export default function Culture({ content }: { content: CultureShowcaseContent }) {
  return (
    <section id="culture" tabIndex={-1} className="shell section-space culture-section" aria-labelledby="culture-title">
      <header className="showcase-header"><h2 id="culture-title">{content.title}</h2></header>
      <div className="culture-list">
        {content.entries.map((entry) => (
          <article key={entry.motif} className="culture-entry">
            <CultureIllustration motif={entry.motif} />
            <h3>{entry.title}</h3>
            <p>{entry.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
