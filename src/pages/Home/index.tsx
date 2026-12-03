import Seo from "../../components/ui/Seo";
import BestSellers from "./BestSellers";
import BrewLabTeaser from "./BrewLabTeaser";
import Categories from "./Categories";
import CommunityGrid from "./CommunityGrid";
import Hero from "./Hero";
import Newsletter from "./Newsletter";
import Places from "./Places";
import PressQuotes from "./PressQuotes";
import TravelBand from "./TravelBand";

export default function Home() {
  return (
    <>
      <Seo description="Grit-free French presses, pour over and cold brew gear designed for the trail, the café and home. Find your brewer, dial in your ratio and brew anywhere." />
      <Hero />
      <Places />
      <BestSellers />
      <BrewLabTeaser />
      <Categories />
      <TravelBand />
      <PressQuotes />
      <CommunityGrid />
      <Newsletter />
    </>
  );
}
