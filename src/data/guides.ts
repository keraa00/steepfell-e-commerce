import type { Guide } from "../types";
import { images } from "./images";

export const guides: Guide[] = [
  {
    slug: "french-press",
    title: "The grit-free French press",
    method: "french-press",
    summary: "A full-bodied, clean cup in four minutes. Our everyday recipe for the Summit and Ridge presses.",
    totalTime: "5 min",
    difficulty: "Easy",
    yieldText: "2 cups (480 ml)",
    image: images.pressPour,
    imageAlt: "Coffee being poured from a stainless French press into a white cup",
    gear: ["French press", "Kettle", "Scale", "Burr grinder (coarse)"],
    steps: [
      {
        title: "Heat and grind",
        body: "Bring water just off the boil, about 200°F (93°C). Grind 32 g of coffee coarse, like sea salt.",
      },
      {
        title: "Bloom",
        body: "Add the grounds, then pour about 64 g of water to wet them all. Give it a gentle stir and let the gas escape.",
        seconds: 30,
      },
      {
        title: "Steep",
        body: "Top up to 480 g of water, set the lid on with the filter just above the coffee, and leave it alone.",
        seconds: 210,
      },
      {
        title: "Plunge",
        body: "Press slowly and evenly, about 20 seconds. The double micro-filter stops extraction as it goes down.",
        seconds: 20,
      },
      {
        title: "Pour and enjoy",
        body: "Pour right away or leave it in the press. With the grounds sealed off it won't turn bitter.",
      },
    ],
    products: ["summit-press", "ridge-press"],
  },
  {
    slug: "pour-over",
    title: "Bright, balanced pour over",
    method: "pour-over",
    summary: "Three slow pours on the Meadow's flat bed for a clean, sweet cup.",
    totalTime: "4 min",
    difficulty: "Medium",
    yieldText: "1 to 2 cups (400 ml)",
    image: images.kitchenPourOver,
    imageAlt: "Person pouring water from a gooseneck kettle into a pour over brewer in a bright kitchen",
    gear: ["Meadow Pour Over Kit", "Gooseneck kettle", "Scale", "Burr grinder (medium-fine)"],
    steps: [
      {
        title: "Rinse",
        body: "Set a paper filter in the brewer and rinse it with hot water. Discard the rinse water.",
      },
      {
        title: "Bloom",
        body: "Add 25 g of medium-fine coffee. Pour 50 g of water in slow spirals and let it bloom.",
        seconds: 45,
      },
      {
        title: "First pour",
        body: "Pour in slow circles from the center out until the scale reads 200 g.",
        seconds: 45,
      },
      {
        title: "Second pour",
        body: "Keep the same slow spiral and pour up to 400 g. Avoid pouring onto the filter walls.",
        seconds: 45,
      },
      {
        title: "Drawdown",
        body: "Let the water drain through. A flat, even bed means an even extraction.",
        seconds: 60,
      },
    ],
    products: ["meadow-pour-over-kit", "meadow-paper-filters"],
  },
  {
    slug: "cold-brew",
    title: "Overnight cold brew",
    method: "cold-brew",
    summary: "Ten minutes of work tonight, smooth low-acid coffee all week.",
    totalTime: "12 to 18 h",
    difficulty: "Easy",
    yieldText: "Concentrate for 4 to 6 drinks",
    image: images.coldBrewPour,
    imageAlt: "Cold brew coffee being poured into a glass",
    gear: ["Cold Brew Kit or French press", "Scale", "Burr grinder (extra-coarse)"],
    steps: [
      {
        title: "Grind",
        body: "Grind 60 g of coffee extra-coarse, like rough breadcrumbs.",
      },
      {
        title: "Combine",
        body: "Add 480 g of cold, filtered water and stir until every ground is wet.",
        seconds: 60,
      },
      {
        title: "Steep",
        body: "Cap it and refrigerate for 12 to 18 hours. Longer gives you a stronger concentrate.",
      },
      {
        title: "Press and serve",
        body: "Press the filter down, then pour over ice. Dilute 1:1 with water or milk to taste.",
      },
    ],
    products: ["cold-brew-kit", "summit-press"],
  },
  {
    slug: "trail-press",
    title: "Coffee on the trail",
    method: "french-press",
    summary: "A proper camp coffee with the Ultralight Trail Press or Commuter Press, no grit in your last sip.",
    totalTime: "6 min",
    difficulty: "Easy",
    yieldText: "1 cup (300 ml)",
    image: images.tentMorning,
    imageAlt: "Hiker drinking from a travel press outside a tent in the mountains",
    gear: ["Ultralight Trail Press or Commuter Press", "Camp stove", "Pre-ground or hand-ground coffee"],
    steps: [
      {
        title: "Boil and rest",
        body: "Bring water to a boil on your stove, then let it rest off the heat for about 30 seconds.",
        seconds: 30,
      },
      {
        title: "Bloom",
        body: "Add 20 g of coarse coffee to the press and pour in a splash of water to wet it.",
        seconds: 30,
      },
      {
        title: "Steep",
        body: "Fill to 300 ml, stir once, and set the filter in. Enjoy the view.",
        seconds: 210,
      },
      {
        title: "Press and sip",
        body: "Press slowly, cap it and drink straight from the bottle.",
        seconds: 20,
      },
    ],
    products: ["ultralight-trail-press", "commuter-press"],
  },
];

export const guideBySlug = new Map(guides.map((g) => [g.slug, g]));
