import { IMG, img } from "./images";

export interface ExperiencePillar {
  title: string;
  description: string;
  image: string;
}

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    title: "Fire",
    description: "Cooking shaped by flame, smoke, and patience.",
    image: img(IMG.expFire),
  },
  {
    title: "Craft",
    description: "Traditional techniques refined through a modern lens.",
    image: img(IMG.expCraft),
  },
  {
    title: "Table",
    description: "An intimate space designed for lingering conversations.",
    image: img(IMG.expTable),
  },
  {
    title: "Season",
    description: "Menus that evolve with the ingredients.",
    image: img(IMG.expSeason),
  },
];
