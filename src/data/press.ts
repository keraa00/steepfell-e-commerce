import fastCompany from "../assets/fastcompany-logo.png?alpha&responsive";
import past from "../assets/past-logo.png?alpha&responsive";
import homegrounds from "../assets/homegrounds-logo.png?alpha&responsive";
import marthaStewart from "../assets/martha-stewart-logo.png?alpha&responsive";
import buzzfeed from "../assets/buzzfeed-logo.png?alpha&responsive";
import type { Picture } from "../types";

export interface PressQuote {
  id: string;
  publication: string;
  logo: Picture;
  quote: string;
}

/**
 * TODO(content): the original site showed one unattributed quote above these logos.
 * The pairing of quotes to publications below is placeholder copy. Replace each
 * with the publication's real quote before launch.
 */
export const pressQuotes: PressQuote[] = [
  {
    id: "fast-company",
    publication: "Fast Company",
    logo: fastCompany,
    quote: "A richly flavored, super aromatic cup of coffee without the usual silt in the bottom.",
  },
  {
    id: "martha-stewart",
    publication: "Martha Stewart",
    logo: marthaStewart,
    quote: "The press isn't just for coffee. A tea filter isolates the leaves to prevent oversteeping.",
  },
  {
    id: "homegrounds",
    publication: "Homegrounds",
    logo: homegrounds,
    quote: "A French press you can take camping without bringing the grit along.",
  },
  {
    id: "buzzfeed",
    publication: "BuzzFeed",
    logo: buzzfeed,
    quote: "The kind of upgrade you notice from the very first cup.",
  },
  {
    id: "past",
    publication: "PAST",
    logo: past,
    quote: "Thoughtful design for a ritual people repeat every single day.",
  },
];
