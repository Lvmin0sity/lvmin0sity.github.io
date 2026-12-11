import type { StaticImageData } from "next/image";

export interface KnowledgeTopic {
  id: string;
  title: string;
  description: string;
  /** Horizontal and vertical plot percentages, followed by optional depth in scene units. */
  position: [x: number, y: number, depth?: number];
}

export interface KnowledgeConnection {
  from: string;
  to: string;
  through: string;
}

export interface KnowledgeMap {
  topics: KnowledgeTopic[];
  connections: KnowledgeConnection[];
}

export type HardwareView = "desktop" | "display" | "portable";

interface HardwareItem {
  label: string;
  name: string;
}

interface HardwareGroup {
  id: HardwareView;
  label: string;
  title: string;
  photo: { image: StaticImageData; alt: string };
  items: HardwareItem[];
}

export interface HardwareShowcaseContent {
  title: string;
  groups: HardwareGroup[];
}

export type CultureMotif = "worlds" | "lyre" | "temple";

export interface CultureShowcaseContent {
  title: string;
  entries: { motif: CultureMotif; title: string }[];
}


