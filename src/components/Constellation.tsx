"use client";

import { useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { KnowledgeMap } from "../content/types";
import "./constellation.css";

const fieldStars = Array.from({ length: 65 }, (_, i) => ({
  x: ((i * 71 + i * i * 7) % 997) / 10,
  y: ((i * 103 + i * i * 19) % 991) / 10,
  size: i % 9 === 0 ? 1.35 : 0.7,
}));

export default function Constellation({ map }: { map: KnowledgeMap }) {
  const [selected, setSelected] = useState(map.topics[0]?.id);
  const [expanded, setExpanded] = useState(true);
  const panelId = useId();
  const bodyId = useId();
  const disclosureRef = useRef<HTMLButtonElement>(null);
  const topic = map.topics.find((item) => item.id === selected) ?? map.topics[0];
  if (!topic) return null;

  const byId = new Map(map.topics.map((item) => [item.id, item]));
  const lines = map.connections.flatMap((connection) => {
    const from = byId.get(connection.from);
    const to = byId.get(connection.to);
    return from && to ? [{ from, to, through: connection.through }] : [];
  });
  const related = lines.filter(({ from, to }) => from.id === topic.id || to.id === topic.id);

  function selectTopic(id: string) {
    setSelected(id);
    setExpanded(true);
  }

  return (
    <div className="knowledge-map">
      <div className="knowledge-map__plot" role="group" aria-label="Choose an intellectual interest">
        <svg className="knowledge-map__paths" width="100%" height="100%" aria-hidden="true">
          {fieldStars.map(({ x, y, size }, index) => (
            <circle key={index} cx={x + "%"} cy={y + "%"} r={size} className="knowledge-map__speck" />
          ))}
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            {lines.map(({ from, to }) => (
              <line
                key={from.id + "-" + to.id}
                x1={from.position[0]}
                y1={from.position[1]}
                x2={to.position[0]}
                y2={to.position[1]}
                className="knowledge-map__line"
                data-connected={from.id === topic.id || to.id === topic.id}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
        </svg>
        {map.topics.map((item) => (
          <button
            key={item.id}
            type="button"
            className="knowledge-map__node"
            style={{ left: item.position[0] + "%", top: item.position[1] + "%" }}
            aria-pressed={item.id === topic.id}
            aria-controls={panelId}
            onClick={() => selectTopic(item.id)}
          >
            <span className="knowledge-map__star" aria-hidden="true"><i /></span>
            <span className="knowledge-map__label">{item.title}</span>
          </button>
        ))}
        <span className="knowledge-map__legend" aria-hidden="true">
          <i /> Select a topic
        </span>
      </div>
      <div className="knowledge-map__detail" id={panelId}>
        <span className="knowledge-map__caption">Selected topic</span>
        <h3>
          <button
            className="knowledge-map__disclosure"
            ref={disclosureRef}
            type="button"
            aria-expanded={expanded}
            aria-controls={bodyId}
            onClick={() => setExpanded(!expanded)}
          >
            {topic.title}
            <ChevronDown size={18} strokeWidth={1.4} aria-hidden="true" />
          </button>
        </h3>
        <div id={bodyId} hidden={!expanded}>
          <p className="knowledge-map__description">{topic.description}</p>
          {related.length > 0 && (
            <div className="knowledge-map__related">
              <span className="knowledge-map__caption">Connections</span>
              <ul>
                {related.map(({ from, to, through }) => {
                  const neighbour = from.id === topic.id ? to : from;
                  return (
                    <li key={neighbour.id}>
                      <button
                        type="button"
                        onClick={() => {
                          selectTopic(neighbour.id);
                          disclosureRef.current?.focus({ preventScroll: true });
                        }}
                        aria-controls={panelId}
                      >
                        <span>{neighbour.title}</span>
                        <span className="knowledge-map__bridge">{through}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
        <span className="knowledge-map__sr" role="status">{topic.title} selected. {expanded ? topic.description : "Description collapsed."}</span>
      </div>
    </div>
  );
}
