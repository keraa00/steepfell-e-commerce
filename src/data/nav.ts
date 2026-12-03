import type { NavLink } from "../types";

export const primaryNav: NavLink[] = [
  { label: "Shop", to: "/shop" },
  { label: "Brew Lab", to: "/brew-lab" },
  { label: "Guides", to: "/guides" },
  { label: "Our Story", to: "/our-story" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All products", to: "/shop" },
      { label: "French press", to: "/shop?category=french-press" },
      { label: "Pour over", to: "/shop?category=pour-over" },
      { label: "Cold brew", to: "/shop?category=cold-brew" },
      { label: "Wishlist", to: "/wishlist" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Brew Lab", to: "/brew-lab" },
      { label: "Find your brewer", to: "/brew-lab#quiz" },
      { label: "Brew guides", to: "/guides" },
      { label: "Our story", to: "/our-story" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Shipping & returns", to: "/help#shipping" },
      { label: "Our guarantee", to: "/help#guarantee" },
      { label: "FAQ", to: "/help#faq" },
      { label: "Contact", to: "/help#contact" },
    ],
  },
];

export const announcements: { text: string; link?: NavLink }[] = [
  { text: "Free U.S. shipping on orders $49+", link: { label: "Shop now", to: "/shop" } },
  { text: "30-day grit-free guarantee. Love it or send it back.", link: { label: "Details", to: "/help#guarantee" } },
  { text: "Not sure which press? Take the 60-second quiz.", link: { label: "Find yours", to: "/brew-lab#quiz" } },
];

export const contact = {
  // Placeholder contact details for the demo store (555-01xx is a reserved fictional range).
  email: "hello@steepfell.com",
  phoneDisplay: "1.800.555.0142",
  phoneHref: "tel:+18005550142",
  instagramTag: "https://www.instagram.com/explore/tags/steepfell/",
};
