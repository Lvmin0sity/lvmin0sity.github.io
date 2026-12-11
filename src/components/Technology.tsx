"use client";

import { useId, useState } from "react";
import { Laptop, Monitor, PcCase } from "lucide-react";
import {
  type HardwareShowcaseContent,
  type HardwareView,
} from "../content/types";
import "./showcases.css";

function CaseFan({ x, y, radius }: { x: number; y: number; radius: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${radius / 25})`}>
      <rect x="-26" y="-26" width="52" height="52" rx="5" className="plate-light" />
      <circle r="23" className="plate-shade" />
      {Array.from({ length: 8 }, (_, blade) => (
        <path key={blade} transform={`rotate(${blade * 45})`} d="M-2-5 Q-13-13-7-20 Q0-24 6-20 Q-3-16 3-7Z" className="plate-light" />
      ))}
      <circle r="6" className="plate-metal" />
      {[[-21, -21], [21, -21], [21, 21], [-21, 21]].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.2" className="plate-screw" />
      ))}
    </g>
  );
}

function DesktopDrawing() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.15">
      <path d="m84 239 211 45 104-40" className="plate-guide" />
      <path d="m110 230 13 3v7l-13-3Zm164 35 16 3v7l-16-3Zm82-24 17-6v7l-17 6Z" className="plate-shade" />
      <path d="m100 89 85-32 200 42-85 32Z" className="plate-light" />
      <g transform="matrix(1 .21 0 1 100 89)">
        <rect width="200" height="140" className="plate-metal" />
        <rect x="7" y="7" width="185" height="116" rx="1.5" className="plate-window" />
        <path d="M21 18h109v72H21z" className="plate-board" />
        <path d="M23 20h16v9H23zm2 13h10v32H25zm75 1h6v42h-6zm10 0h6v42h-6z" className="plate-metal" />
        <CaseFan x={68} y={51} radius={22} />
        <CaseFan x={164} y={35} radius={18} />
        <CaseFan x={164} y={77} radius={18} />
        <path d="M24 85h111v14H24z" className="plate-metal" />
        <path d="M31 89h70m-70 4h92m12-3c16 1 14 17 30 20" className="plate-detail" />
        <path d="M9 107h181v14H9z" className="plate-light" />
        <path d="M15 130h29m4 0h9m3 0h4" className="plate-detail" />
        {[[4, 4], [196, 4], [4, 122], [196, 122]].map(([cx, cy]) => (
          <circle key={cx + "-" + cy} cx={cx} cy={cy} r="1.15" className="plate-screw" />
        ))}
      </g>
      <g transform="matrix(1 -.376 0 1 300 131)">
        <rect width="85" height="140" className="plate-metal" />
        <rect x="5" y="5" width="75" height="129" rx="2" className="plate-light" />
        <CaseFan x={42.5} y={41} radius={25} />
        <CaseFan x={42.5} y={99} radius={25} />
        {Array.from({ length: 19 }, (_, i) => (
          <path key={i} d={`M${8 + i * 3.8} 9v121`} className="plate-grille" />
        ))}
      </g>
      <g transform="matrix(1 .21 1 -.376 100 89)">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M${20 + i * 8} 13v57`} className="plate-vent" />
        ))}
        <circle cx="176" cy="19" r="5" className="plate-metal" />
        <path d="M162 35h16v4h-16zm0 11h16v4h-16z" className="plate-shade" />
      </g>
    </g>
  );
}

function DisplayDrawing({ clipId }: { clipId: string }) {
  const screen = "M52 47Q209 85 442 49L434 191Q231 224 58 190Z";
  return (
    <g strokeLinejoin="round" strokeWidth="1.5">
      <path d="m204 240 50 8 51-14-44-6Z" className="plate-metal" />
      <path d="M235 192h22v40l-6 7-18-3z" className="plate-shade" />
      <path d="M45 39Q217 78 448 40l-7 159Q226 233 50 198Z" className="plate-metal" />
      <path d={screen} className="plate-window" />
      <clipPath id={clipId}><path d={screen} /></clipPath>
      <g clipPath={`url(#${clipId})`} className="plate-contours">
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M32 ${95 + i * 4.5} C165 ${240 + i * 2.1} 174 ${38 + i * 2.5} 258 ${105 + i * 4.6} S377 ${188 + i * 5} 461 ${44 + i * 2.4}`} />
        ))}
      </g>
      <path d="m179 247 74 12 89-26" className="plate-guide" />
    </g>
  );
}

function PortableDrawing() {
  return (
    <g strokeLinejoin="round" strokeWidth="1.4">
      <path d="m62 197 228 34 62-51-220-29Z" className="plate-metal" />
      <path d="m62 197 228 34v4L65 202Z" className="plate-shade" />
      <path d="m131 151 14-107q0-5 6-4l211 27q5 1 4 6l-14 107Z" className="plate-shade" />
      <path d="m151 47 207 27-13 95-206-25Z" className="plate-window" />
      <g transform="matrix(1 .135 -.13 1 150 49)" className="plate-contours">
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M6 ${58 + i * 1.5} Q31 ${14 + i * 7} 74 ${42 + i * 3} T197 ${40 + i * 4}`} />
        ))}
      </g>
      <g transform="matrix(1 .145 -1.05 .8 137 158)">
        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 15 }, (_, col) => (
            <rect key={row + "-" + col} x={col * 12.6} y={row * 5.5} width="10" height="3.2" rx=".65" className="plate-key" />
          )),
        )}
        <rect x="60" y="30" width="68" height="15" rx="2" className="plate-light" />
      </g>
      <g transform="translate(376 145) rotate(11)">
        <rect x="-16" y="-24" width="47" height="93" rx="8" className="plate-metal" />
        <rect x="-13" y="-20" width="41" height="84" rx="6" className="plate-window" />
        <rect x="-.5" y="-16" width="14" height="3.2" rx="1.6" className="plate-screw" />
      </g>
      <g transform="translate(335 224) rotate(17)">
        <rect x="-9" y="-29" width="18" height="58" rx="5" className="plate-metal" />
        <rect x="-15" y="-15" width="30" height="31" rx="8" className="plate-light" />
        <rect x="-12" y="-12" width="24" height="25" rx="6" className="plate-window" />
        <path d="M0-8v9l7 3" className="plate-detail" />
      </g>
    </g>
  );
}

function HardwareDrawing({ view }: { view: HardwareView }) {
  const clipId = useId();
  return (
    <svg viewBox="0 0 480 320" aria-hidden="true" className="hardware-art">
      <g className="plate-guide">
        <path d="M45 56V44h12m368 0h12v12M45 262v12h12m368 0h12v-12" />
      </g>
      {view === "desktop" && <DesktopDrawing />}
      {view === "display" && <DisplayDrawing clipId={clipId} />}
      {view === "portable" && <PortableDrawing />}
    </svg>
  );
}

const viewIcons = { desktop: PcCase, display: Monitor, portable: Laptop };

export default function Technology({ content }: { content: HardwareShowcaseContent }) {
  const [selection, setSelection] = useState<HardwareView>("desktop");
  const panelId = useId();
  const active = content.groups.find((group) => group.id === selection) ?? content.groups[0];
  if (!active) return null;

  return (
    <section id="technology" tabIndex={-1} className="shell section-space equipment-section" aria-labelledby="equipment-title">
      <header className="showcase-header">
        <h2 id="equipment-title">{content.title}</h2>
        <p>{content.intro}</p>
      </header>
      <div className="hardware-plate">
        <div className="hardware-switches" role="group" aria-label="Choose hardware to explore">
          {content.groups.map((group) => {
            const Icon = viewIcons[group.id];
            return (
              <button
                type="button"
                key={group.id}
                aria-pressed={active.id === group.id}
                aria-controls={panelId}
                onClick={() => setSelection(group.id)}
              >
                <Icon aria-hidden="true" size={16} strokeWidth={1.45} />
                {group.label}
              </button>
            );
          })}
        </div>
        <div className="hardware-spread" id={panelId}>
          <div className="hardware-image">
            <HardwareDrawing view={active.id} />
          </div>
          <div className="hardware-description" aria-live="polite" aria-atomic="true">
            <h3>{active.title}</h3>
            <p>{active.note}</p>
            <dl>
              {active.items.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
