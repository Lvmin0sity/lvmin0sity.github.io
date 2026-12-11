export interface KnowledgeTopic {
  id: string;
  title: string;
  description: string;
  /** Position of the star, as percentages of the plot width and height. */
  position: [number, number];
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
  note: string;
  items: HardwareItem[];
}

export interface HardwareShowcaseContent {
  title: string;
  intro: string;
  groups: HardwareGroup[];
}

export type CultureMotif = "worlds" | "lyre" | "mind";

export interface CultureShowcaseContent {
  title: string;
  entries: { motif: CultureMotif; title: string; body: string }[];
}

