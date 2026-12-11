"use client";

import { useId, useState } from "react";
import { Laptop, Monitor, PcCase } from "lucide-react";
import Image from "next/image";
import {
  type HardwareShowcaseContent,
  type HardwareView,
} from "../content/types";
import "./showcases.css";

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
            <Image key={active.id} className="hardware-photo" src={active.photo.image} alt={active.photo.alt} unoptimized />
          </div>
          <div className="hardware-description" aria-live="polite" aria-atomic="true">
            <h3>{active.title}</h3>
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
