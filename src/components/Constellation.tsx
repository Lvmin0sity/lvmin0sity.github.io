"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Minus, Plus, RotateCcw } from "lucide-react";
import type { KnowledgeMap } from "../content/types";
import { mountConstellation } from "./constellation-scene";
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
  const controlsId = useId();
  const disclosureRef = useRef<HTMLButtonElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ReturnType<typeof mountConstellation>>(null);
  const topic = map.topics.find((item) => item.id === selected) ?? map.topics[0];
  const topicId = topic?.id;

  useEffect(() => {
    const plot = plotRef.current;
    const canvas = canvasRef.current;
    if (!plot || !canvas) return;

    const scene = mountConstellation(plot, canvas, map);
    sceneRef.current = scene;
    return () => {
      scene?.dispose();
      sceneRef.current = null;
    };
  }, [map]);

  useEffect(() => {
    sceneRef.current?.select(topicId);
  }, [map, topicId]);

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
      <div className="knowledge-map__plot" ref={plotRef} role="group" aria-label="Choose an intellectual interest">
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
        <canvas
          className="knowledge-map__canvas"
          ref={canvasRef}
          tabIndex={0}
          role="group"
          aria-label="3D constellation view"
          aria-describedby={controlsId}
        />
        {map.topics.map((item) => (
          <button
            key={item.id}
            type="button"
            className="knowledge-map__node"
            data-topic-id={item.id}
            style={{ "--topic-x": item.position[0] + "%", "--topic-y": item.position[1] + "%" } as React.CSSProperties}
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
        <div className="knowledge-map__controls">
          <span className="knowledge-map__hint" aria-hidden="true">Drag to orbit</span>
          <span className="knowledge-map__sr" id={controlsId}>
            Use the arrow keys to orbit, Shift with the arrow keys to pan, plus or minus to zoom, and Home to reset the view.
          </span>
          <div className="knowledge-map__actions" role="group" aria-label="View controls">
            <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => sceneRef.current?.zoom(-1)}>
              <Minus size={17} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => sceneRef.current?.zoom(1)}>
              <Plus size={17} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Reset view" title="Reset view" onClick={() => sceneRef.current?.resetView()}>
              <RotateCcw size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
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
