/**
 * Every photo in the site, imported once through the responsive pipeline
 * (AVIF + WebP + fallback, srcset at useful widths, intrinsic width/height).
 */
import collection1 from "../assets/collection1.png?responsive";
import collection2 from "../assets/collection2.png?responsive";
import collection3 from "../assets/collection3.png?responsive";
import collection4 from "../assets/collection4.png?responsive";
import products1 from "../assets/products1.jpeg?responsive";
import products1hover from "../assets/products1hover.png?responsive";
import products2 from "../assets/products2.png?responsive";
import products2hover from "../assets/products2hover.png?responsive";
import products3 from "../assets/products3.png?responsive";
import products3hover from "../assets/products3hover.png?responsive";
import gallery1 from "../assets/gallery1.png?responsive";
import gallery2 from "../assets/gallery2.png?responsive";
import gallery3 from "../assets/gallery3.png?responsive";
import gallery4 from "../assets/gallery4.png?responsive";
import gallery5 from "../assets/gallery5.png?responsive";
import gallery6 from "../assets/gallery6.png?responsive";
import groupTravel from "../assets/Group-26.png?responsive";
import view from "../assets/view.png?responsive";
import hero from "../assets/hero.jpeg?responsive";
import slider2 from "../assets/slider2.png?responsive";
import slider3 from "../assets/slider3.png?responsive";
import slider4 from "../assets/slider4.png?responsive";
import slider5 from "../assets/slider5.png?responsive";
import slider6 from "../assets/slider6.png?responsive";

export const images = {
  // Packshots
  p7Stainless: collection1,
  p6Black: collection2,
  bloomKit: collection3,
  p0Stainless: collection4,
  p5Glass: products1hover,
  bloomOnBlue: products2hover,
  coldBrewBottle: products3hover,
  travelPressHands: groupTravel,

  // Lifestyle
  pressPour: products1,
  pourOverKettle: products2,
  coldBrewPour: products3,
  travelPressMeadow: gallery1,
  whitePressBook: gallery2,
  kitchenPourOver: gallery3,
  travelPressTote: gallery4,
  cafePress: gallery5,
  tentMorning: gallery6,
  yosemite: view,
  campPour: hero,

  // Community
  ugcPressTopDown: slider2,
  ugcBackpack: slider3,
  ugcIced: slider4,
  ugcTailgate: slider5,
  ugcBloomTopDown: slider6,
};
