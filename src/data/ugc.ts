import type { Picture } from "../types";
import { images } from "./images";

export interface UgcPost {
  id: string;
  image: Picture;
  alt: string;
  caption: string;
}

export const ugcPosts: UgcPost[] = [
  {
    id: "backpack",
    image: images.ugcBackpack,
    alt: "Hiker with a travel press strapped to a blue backpack on a mountain trail",
    caption: "Strapped in for the switchbacks.",
  },
  {
    id: "press-top-down",
    image: images.ugcPressTopDown,
    alt: "Top-down view of a stainless press on a wooden counter with fresh ingredients",
    caption: "Sunday brunch, pressed properly.",
  },
  {
    id: "iced",
    image: images.ugcIced,
    alt: "Close-up of cream swirling into iced cold brew",
    caption: "Cold brew season never really ends.",
  },
  {
    id: "tailgate",
    image: images.ugcTailgate,
    alt: "Man drinking from a travel press at the back of an SUV in the forest",
    caption: "Tailgate coffee, forest edition.",
  },
  {
    id: "filter-top-down",
    image: images.ugcPaperFilterTopDown,
    alt: "Top-down view of coffee blooming in a fluted paper filter",
    caption: "That first bloom.",
  },
  {
    id: "meadow",
    image: images.commuterMeadow,
    alt: "Hand holding a black travel press above a green mountain meadow",
    caption: "Above the treeline.",
  },
];
