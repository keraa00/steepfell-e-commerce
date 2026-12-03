import PagePlaceholder from "../components/ui/PagePlaceholder";
import Seo from "../components/ui/Seo";

export default function BrewLab() {
  return (
    <>
      <Seo
        title="Brew Lab"
        description="Dial in your coffee-to-water ratio, follow a guided brew timer and find the Steepfell brewer that fits your routine."
      />
      <PagePlaceholder
        eyebrow="Brew Lab"
        title={
          <>
            Dial it <em>in.</em>
          </>
        }
        intro="Ratio calculator, guided brew timer and the Find your brewer quiz."
        phase={4}
      />
      <div id="quiz" />
    </>
  );
}
