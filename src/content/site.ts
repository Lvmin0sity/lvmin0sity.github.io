import type { CultureShowcaseContent, HardwareShowcaseContent, KnowledgeMap } from "./types";

// Edit personal information, section visibility and collections in this file.
export const site = {
  name: "Lumi",
  title: "Lumi · Personal Observatory",
  description: "A personal introduction to Lumi, a science student in Norway exploring physics, technology, games, and the connections between them.",
  location: "Norway",
  hero: {
    label: "Personal observatory",
    introduction: "Curious about the mechanisms behind everything.",
  },
  identity: {
    pronouns: "She/they",
    text: "I use she/they pronouns and place myself somewhere on the agender–demigirl spectrum. I like having room to think about what those words mean to me.",
  },
  visibility: {
    hero: true,
    about: true,
    constellation: true,
    technology: true,
    culture: true,
    thinking: true,
    identity: true,
    curious: true,
    footer: true,
  },
  about: [
    "I’m Lumi, an upper secondary school student in Norway studying the sciences. I’m fairly quiet, but a good question can keep me occupied for a long time. Knowing that something happens usually leaves me wondering how.",
    "My interests tend to overlap. A question about a pixel leads me to the materials in a display. A thought about consciousness takes me back to the movement of ions. I like following those connections and seeing where they go.",
  ],
  constellation: {
    topics: [
      {
        id: "physics",
        title: "Physics",
        description:
          "I’m drawn to questions of scale, from quantum mechanics to cosmology. What determines how a nucleus decays and the radiation it emits? What can relativity tell us about spacetime near the beginning of the universe?",
        position: [28, 29],
      },
      {
        id: "chemistry",
        title: "Chemistry",
        description:
          "I like following a property of a material back to its atoms. The way a small change in a molecule can alter how it interacts with the body makes pharmacology especially interesting to me.",
        position: [18, 69],
      },
      {
        id: "neuroscience",
        title: "Neuroscience",
        description:
          "I’m curious about what happens between one neuron and the next. Neurotransmitters and ion channels give me a way into physiology, while questions about perception lead me towards psychology and neurodiversity.",
        position: [58, 76],
      },
      {
        id: "computing",
        title: "Computing",
        description:
          "I like tracing a frame on a screen back through the software and hardware that produced it. CPUs, GPUs, operating systems and OLED displays each give me a different part of that picture.",
        position: [79, 45],
      },
      {
        id: "philosophy",
        title: "Philosophy",
        description:
          "I’m interested in what makes something count as an explanation. Consciousness is a question I keep returning to, especially where a description of brain activity meets the experience of being someone.",
        position: [61, 15],
      },
    ],
    connections: [
      { from: "physics", to: "chemistry", through: "Quantum behaviour" },
      { from: "physics", to: "computing", through: "Semiconductors" },
      { from: "physics", to: "philosophy", through: "The nature of time" },
      { from: "chemistry", to: "neuroscience", through: "Chemical signalling" },
      { from: "neuroscience", to: "philosophy", through: "Consciousness" },
    ],
  } satisfies KnowledgeMap,
  hardware: {
    title: "My technology",
    intro: "I like knowing what happens between a line of code and the image that appears on a screen.",
    groups: [
      {
        id: "desktop",
        label: "Desktop",
        title: "A desktop in white",
        note: "Custom PCs bring several of my interests together. I’m curious about how a CPU organises its work, what a GPU can do in parallel, and where software leaves room for optimisation.",
        items: [
          { label: "Build", name: "White-themed custom desktop PC" },
          { label: "Processor", name: "AMD Ryzen 7 9800X3D" },
          { label: "Graphics", name: "NVIDIA GeForce RTX 5070" },
        ],
      },
      {
        id: "display",
        label: "Display",
        title: "Light at the pixel",
        note: "OLED interests me because each pixel produces its own light. It makes the last step in the rendering process feel particularly tangible.",
        items: [
          { label: "Monitor", name: "Odyssey OLED G8 Ultrawide G85SD" },
          { label: "Display technology", name: "OLED" },
        ],
      },
      {
        id: "portable",
        label: "Portable",
        title: "The portable side",
        note: "Apple Silicon and macOS give me another way to think about computer architecture. I’m interested in where the design of the chip meets the design of the operating system.",
        items: [
          { label: "Laptop", name: "MacBook Pro with M1 Pro" },
          { label: "Phone", name: "iPhone 16 Pro" },
          { label: "Watch", name: "Apple Watch Series 10" },
        ],
      },
    ],
  } satisfies HardwareShowcaseContent,
  culture: {
    title: "Games & culture",
    entries: [
      {
        motif: "worlds",
        title: "Other worlds",
        body: "I like tinkering with the systems in modded Minecraft. My other favourites take me from the caverns of Hollow Knight to the ocean of Subnautica and the landscapes of Genshin Impact. Emulation makes me curious about what it takes to run a game smoothly on different hardware.",
      },
      {
        motif: "lyre",
        title: "Myth, on stage",
        body: "Greek mythology and musical theatre meet in a particular interest of mine. I like thinking about what happens to a familiar myth when the person telling it changes, or when a thought becomes a song.",
      },
      {
        motif: "mind",
        title: "Inner lives",
        body: "Psychology and neurodiversity make me curious about how differently people experience the same world. That question is close to what draws me to philosophy, personal identity and self-expression.",
      },
    ],
  } satisfies CultureShowcaseContent,
  thinking: [
    "When an explanation seems obvious, I like to slow down and ask what I’m taking for granted. Working through a small example often helps me find the part I don’t quite understand yet.",
    "I enjoy looking at a question from more than one discipline. I also pay attention to my own reactions. Sometimes a feeling of hesitation is the first clue that an idea needs a closer look. Some questions stay open, and I’m comfortable leaving space for them.",
  ],
  curious: [
    "Predicting nuclear decay mechanisms",
    "The relationship between spacetime and the Big Bang",
    "Computer architecture and rendering optimisation",
    "Neurotransmission and ion channels",
    "The mechanisms underlying consciousness",
  ],
  footer: "Thank you for spending a little time in my orbit.",
  socialLinks: [] as { label: string; url: string }[],
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "constellation", label: "Constellation" },
  { id: "technology", label: "Technology" },
  { id: "culture", label: "Culture" },
  { id: "thinking", label: "Fieldnotes" },
] as const;
