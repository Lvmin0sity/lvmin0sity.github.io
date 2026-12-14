import desktopPhoto from "@/assets/setup/desktop.webp";
import displayPhoto from "@/assets/setup/display.webp";
import portablePhoto from "@/assets/setup/portable.webp";
import type { CultureShowcaseContent, HardwareShowcaseContent, KnowledgeMap } from "./types";

// Edit personal information, section visibility and collections in this file.
export const site = {
  name: "Lumi",
  title: "Lumi · Personal Observatory",
  description: "Lumi is a student of the sciences in Norway with interests in science, philosophy and neurodiversity.",
  location: "Norway",
  hero: {
    label: "Personal observatory",
    introduction: "Science and philosophy.",
  },
  identity: {
    pronouns: "She/they",
    text: "I use she/they pronouns and identify as non-binary.",
  },
  visibility: {
    hero: true,
    about: true,
    constellation: true,
    technology: true,
    culture: true,
    closing: true,
    identity: true,
    footer: true,
  },
  about: [
    "I’m a student of the sciences in Norway. My interests include physics and science, philosophy and psychology and building PCs.",
    "Neurodiversity is especially interesting to me, shaped by my own experience of neurodivergence.",
  ],
  constellation: {
    topics: [
      {
        id: "physics",
        title: "Physics",
        description: "The  principles that describe how the physical world behaves.",
        position: [26, 31, 1.3],
      },
      {
        id: "chemistry",
        title: "Chemistry",
        description: "What materials are made of and how they change.",
        position: [18, 69, -0.9],
      },
      {
        id: "neurodiversity",
        title: "Neurodiversity",
        description: "An interest grounded in my own experience of neurodivergence.",
        position: [58, 76, 0.8],
      },
      {
        id: "hardware",
        title: "PC hardware",
        description: "The practical side of choosing parts and putting together a PC for gaming.",
        position: [79, 45, 1.1],
      },
      {
        id: "philosophy",
        title: "Philosophy",
        description: "How we make sense of the world and examine our assumptions.",
        position: [63, 13, -1.4],
      },
    ],
    connections: [
      { from: "physics", to: "chemistry", through: "Matter and materials" },
      { from: "physics", to: "hardware", through: "How hardware works" },
      { from: "physics", to: "philosophy", through: "How we explain things" },
      { from: "philosophy", to: "neurodiversity", through: "Different perspectives" },
    ],
  } satisfies KnowledgeMap,
  hardware: {
    title: "My setup",
    groups: [
      {
        id: "desktop",
        label: "Desktop",
        title: "Custom desktop PC",
        photo: { image: desktopPhoto, alt: "Inside my white desktop PC, with illuminated fans, a liquid cooler and a GeForce RTX graphics card." },
        items: [
          { label: "Build", name: "White custom-built PC" },
          { label: "Processor", name: "AMD Ryzen 7 9800X3D" },
          { label: "Graphics", name: "NVIDIA GeForce RTX 5070" },
        ],
      },
      {
        id: "display",
        label: "Display",
        title: "Odyssey OLED G8",
        photo: { image: displayPhoto, alt: "Samsung Odyssey OLED G8 ultrawide monitor on its stand, with feature icons below the screen." },
        items: [
          { label: "Monitor", name: "Odyssey OLED G8 Ultrawide G85SD" },
          { label: "Display technology", name: "OLED" },
        ],
      },
      {
        id: "portable",
        label: "Portable",
        title: "Portable devices",
        photo: { image: portablePhoto, alt: "An open MacBook Pro on a wooden surface by a window." },
        items: [
          { label: "Laptop", name: "MacBook Pro M1 Pro" },
          { label: "Phone", name: "iPhone 16 Pro" },
          { label: "Watch", name: "Apple Watch Series 10" },
        ],
      },
    ],
  } satisfies HardwareShowcaseContent,
  culture: {
    title: "Games & culture",
    entries: [
      { motif: "worlds", title: "Gaming" },
      { motif: "lyre", title: "Musical theatre" },
      { motif: "temple", title: "Greek mythology" },
    ],
  } satisfies CultureShowcaseContent,
  closing: {
    title: "For now",
    text: "This is what I’m interested in right now. If I come back to this in a year, I expect I’ll have a few edits.",
  },
  footer: "fist my bump.",
  socialLinks: [
    {label: "Github", url: "https://github.com/Lvmin0sity"},
  ] as { label: string; url: string }[],
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "constellation", label: "Constellation" },
  { id: "technology", label: "Technology" },
  { id: "culture", label: "Culture" },
] as const;
